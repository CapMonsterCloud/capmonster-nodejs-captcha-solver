/* eslint-disable */
// Gate for examples/: the manifest is valid and every example runs.
//
// Checks:
//   1. examples/index.json is a flat JSON object and every value is an existing file.
//   2. Every examples/**/*.js passes `node --check` (browser examples are checked as ES modules).
//   3. Every example type-checks (TypeScript checkJs) against the SDK declarations in dist/, which catches
//      misspelled or removed request parameters.
//   4. Every example runs to the "Solution:" line against a local mock of the CapMonster Cloud API
//      (requests are built by the real SDK from dist/, so wrong class or parameter names fail).
//      Each example runs twice: as is, and with the commented own-proxy block(s) uncommented.
//      The mock also validates every createTask body: client key from CAPMONSTER_API_KEY, non-empty task type,
//      no null/"undefined" values, a valid websiteURL, and the proxy fields present in the own-proxy run.
//      The solution printed by the example must be a non-empty object (see examples-preload.js).
//
// Limits: browser examples run in Node.js with a stubbed `document`, so the browser transport (fetch) and
// bundling are not covered here.
//
// No real network calls are made and no API key is needed. Run `npm ci` (it builds dist/) first.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '../..');
const EXAMPLES = path.join(ROOT, 'examples');
const TMP = path.join(ROOT, '.examples-check-tmp'); // must be inside the package root to resolve the SDK by name
const errors = [];

function listJs(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listJs(p) : e.name.endsWith('.js') ? [p] : [];
  });
}

// 1. Manifest
let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(path.join(EXAMPLES, 'index.json'), 'utf8'));
} catch (e) {
  console.error(`examples/index.json is not valid JSON: ${e.message}`);
  process.exit(1);
}
if (manifest === null || typeof manifest !== 'object' || Array.isArray(manifest)) {
  console.error('examples/index.json must be a flat JSON object');
  process.exit(1);
}
for (const [key, rel] of Object.entries(manifest)) {
  if (typeof rel !== 'string' || !fs.statSync(path.join(ROOT, rel), { throwIfNoEntry: false })?.isFile()) {
    errors.push(`manifest entry ${key}: file ${JSON.stringify(rel)} does not exist`);
  }
}

const files = listJs(EXAMPLES).sort();
const isBrowser = (f) => path.relative(EXAMPLES, f).split(path.sep)[0] === 'browser';

// Mock CapMonster Cloud API
let taskType;
const created = [];
const requestProblems = [];

// Returns a list of problems found in a createTask body built by the SDK.
function validateRequest(body) {
  const problems = [];
  if (typeof body.clientKey !== 'string' || !body.clientKey) problems.push('clientKey is missing');
  const task = body.task;
  if (task === null || typeof task !== 'object') return [...problems, 'task is missing'];
  if (typeof task.type !== 'string' || !task.type) problems.push('task.type is missing');
  if (Object.keys(task).length < 2) problems.push(`task ${task.type} has no parameters`);
  const walk = (value, where) => {
    if (value === null || value === 'undefined' || value === '[object Object]') problems.push(`${where} = ${JSON.stringify(value)}`);
    else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${where}[${i}]`));
    else if (typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, `${where}.${k}`);
  };
  walk(task, 'task');
  if ('websiteURL' in task) {
    try {
      if (!/^https?:$/.test(new URL(task.websiteURL).protocol)) problems.push('websiteURL is not http(s)');
    } catch {
      problems.push(`websiteURL is not a valid URL: ${JSON.stringify(task.websiteURL)}`);
    }
  }
  if ('proxyType' in task) {
    for (const f of ['proxyAddress', 'proxyPort']) if (!task[f]) problems.push(`proxyType is set but ${f} is missing`);
  }
  return problems;
}
const server = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const route = (req.url || '').split('?')[0];
    let body = '{"errorId":0}';
    if (route === '/getBalance') body = '{"errorId":0,"balance":1.23}';
    if (route === '/createTask') {
      const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      taskType = parsed.task.type;
      created.push(parsed);
      requestProblems.push(...validateRequest(parsed));
      body = '{"errorId":0,"taskId":1}';
    }
    if (route === '/getTaskResult') {
      body = /Turnstile/.test(taskType || '')
        ? '{"errorId":0,"status":"ready","solution":{"token":"mock-token"}}'
        : '{"errorId":0,"status":"ready","solution":{"gRecaptchaResponse":"mock-token"}}';
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(body);
  });
});

function run(file, uncomment, port) {
  const rel = path.relative(ROOT, file);
  let src = fs.readFileSync(file, 'utf8');
  if (/[\u0400-\u04FF]/.test(src)) errors.push(`${rel}: contains Cyrillic text`);
  const original = src;
  if (uncomment) {
    src = src
      .split('\n')
      .filter((l) => l.trim() !== '/*' && l.trim() !== '*/')
      .join('\n');
  }
  // browser examples are ES modules: run a copy with the .mjs extension
  const target = path.join(TMP, `${path.basename(file, '.js')}-${uncomment ? 'proxy' : 'base'}${isBrowser(file) ? '.mjs' : '.js'}`);
  fs.writeFileSync(target, src);
  const label = `${rel}${uncomment ? ' (own-proxy block uncommented)' : ''}`;

  const syntax = spawnSync(process.execPath, ['--check', target], { encoding: 'utf8' });
  if (syntax.status !== 0) {
    errors.push(`${label}: syntax error\n${syntax.stderr}`);
    return Promise.resolve();
  }
  created.length = 0;
  requestProblems.length = 0;
  return new Promise((resolve) => {
    const child = require('child_process').spawn(process.execPath, ['-r', path.join(__dirname, 'examples-preload.js'), target], {
      env: { ...process.env, CAPMONSTER_API_KEY: 'test-key', EXAMPLES_MOCK_PORT: String(port) },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    const timer = setTimeout(() => child.kill('SIGKILL'), 30000);
    child.on('exit', (code) => {
      clearTimeout(timer);
      if (code !== 0) errors.push(`${label}: did not finish with a solution (exit ${code})\n${out.slice(-800)}`);
      else if (!created.length || created[0].clientKey !== 'test-key') errors.push(`${label}: key is not taken from CAPMONSTER_API_KEY`);
      else if (requestProblems.length) errors.push(`${label}: invalid createTask request: ${requestProblems.join('; ')}`);
      else if (uncomment && src !== original && created[0].task.proxyType === undefined) {
        errors.push(`${label}: own-proxy block is uncommented but the request has no proxy`);
      }
      resolve();
    });
  });
}

// Type check: the same examples, base and own-proxy variants, with two JS-only workarounds in the copies
// (`proxyType` literal types and the optional env var would otherwise fail under checkJs).
function typeCheck() {
  for (const variant of ['base', 'proxy']) {
    const dir = path.join(TMP, `tsc-${variant}`);
    for (const file of files) {
      const out = path.join(dir, path.relative(ROOT, file));
      fs.mkdirSync(path.dirname(out), { recursive: true });
      let inComment = false;
      const lines = [];
      for (let line of fs.readFileSync(file, 'utf8').split('\n')) {
        const t = line.trim();
        if (t === '/*' || t === '*/') {
          inComment = t === '/*';
          if (variant === 'proxy') continue;
        } else if (!inComment || variant === 'proxy') {
          line = line.replace(/proxyType: ("(?:http|https|socks4|socks5)")/, 'proxyType: /** @type {$1} */ ($1)');
        }
        lines.push(line.replace('process.env.CAPMONSTER_API_KEY;', '/** @type {string} */ (process.env.CAPMONSTER_API_KEY);'));
      }
      fs.writeFileSync(out, lines.join('\n'));
    }
    fs.writeFileSync(
      path.join(dir, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          allowJs: true, checkJs: true, noEmit: true, strict: true, skipLibCheck: true,
          target: 'es2020', module: 'esnext', moduleResolution: 'node', lib: ['es2020', 'dom'], types: ['node'],
          baseUrl: ROOT, paths: { '@zennolab_com/capmonstercloud-client': ['dist/index.d.ts'] },
        },
        include: ['examples/**/*.js'],
      }),
    );
    const tsc = spawnSync(process.execPath, [path.join(ROOT, 'node_modules/typescript/bin/tsc'), '-p', dir], { encoding: 'utf8' });
    if (tsc.status !== 0) errors.push(`type check (${variant}) failed:\n${tsc.stdout}${tsc.stderr}`);
  }
}

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.mkdirSync(TMP);
  try {
    typeCheck();
    for (const file of files) {
      await run(file, false, port);
      await run(file, true, port);
    }
  } finally {
    fs.rmSync(TMP, { recursive: true, force: true });
    server.close();
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`OK: ${Object.keys(manifest).length} manifest entries, ${files.length} example files checked`);
  process.exit(0);
});

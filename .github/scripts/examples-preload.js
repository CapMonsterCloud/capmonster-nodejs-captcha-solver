/* eslint-disable */
// Preload for .github/scripts/check-examples.js: runs an example against a local mock API.
//  - redirects https requests of the SDK to the mock server (port in EXAMPLES_MOCK_PORT);
//  - stubs `document` so browser examples (DOMContentLoaded) start immediately;
//  - ends the process with 0 once the example prints "Solution:", with 1 on console.error.
const http = require('http');
const https = require('https');

const port = Number(process.env.EXAMPLES_MOCK_PORT);
https.request = (options, callback) =>
  http.request({ ...options, protocol: 'http:', host: '127.0.0.1', hostname: '127.0.0.1', port, agent: undefined }, callback);

globalThis.document = {
  addEventListener: (event, fn) => {
    if (event === 'DOMContentLoaded') setTimeout(fn, 0);
  },
};

const log = console.log;
console.log = (...args) => {
  log(...args);
  if (args[0] === 'Solution:') process.exit(0);
};
const error = console.error;
console.error = (...args) => {
  error(...args);
  process.exit(1);
};

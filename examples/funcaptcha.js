const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  FunCaptchaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveFunCaptcha() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // FunCaptcha can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const funCaptchaRequest = new FunCaptchaRequest({
    websiteURL: "https://yourwebsite.com/page-with-funcaptcha",
    websitePublicKey: "your-website-public-key",
    funcaptchaApiJSSubdomain: "your-funcaptcha-api-subdomain",
    data: '{"blob":"your-blob-value"}',
    proxy,
    userAgent: "userAgentPlaceholder",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(funCaptchaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveFunCaptcha().catch(console.error);

const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  MTCaptchaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveMTCaptcha() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let mtcaptchaRequest = new MTCaptchaRequest({
    websiteURL: "https://yourwebsite.com/page-with-mtcaptcha",
    websiteKey: "your-website-key",
    isInvisible: false,
    pageAction: "login",
  });

  // Example with your own proxy
  // Uncomment this block if you want to use your own proxy
  /*
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  mtcaptchaRequest = new MTCaptchaRequest({
    websiteURL: "https://yourwebsite.com/page-with-mtcaptcha",
    websiteKey: "your-website-key",
    isInvisible: false,
    pageAction: "login",
    proxy,
    userAgent: "userAgentPlaceholder",
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(mtcaptchaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveMTCaptcha().catch(console.error);

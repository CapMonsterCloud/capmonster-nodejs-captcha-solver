const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  RecaptchaV2EnterpriseRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveRecaptchaV2Enterprise() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let recaptcha2EnterpriseRequest = new RecaptchaV2EnterpriseRequest({
    websiteURL: "https://yourwebsite.com/page-with-recaptcha",
    websiteKey: "your-website-key",
    pageAction: "your-page-action",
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

  recaptcha2EnterpriseRequest = new RecaptchaV2EnterpriseRequest({
    websiteURL: "https://yourwebsite.com/page-with-recaptcha",
    websiteKey: "your-website-key",
    pageAction: "your-page-action",
    proxy,
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(recaptcha2EnterpriseRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveRecaptchaV2Enterprise().catch(console.error);

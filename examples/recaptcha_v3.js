const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  RecaptchaV3ProxylessRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveRecaptchaV3() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for RecaptchaV3ProxylessRequest
  const recaptcha3Request = new RecaptchaV3ProxylessRequest({
    websiteURL: "https://yourwebsite.com/page-with-recaptcha",
    websiteKey: "your-website-key",
    minScore: 0.7,
    pageAction: "your-page-action",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(recaptcha3Request);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveRecaptchaV3().catch(console.error);

const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ArCaptchaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveArCaptcha() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  const arcaptchaRequest = new ArCaptchaRequest({
    websiteURL: "https://yourwebsite.com/page-with-arcaptcha",
    websiteKey: "your-website-key",
    isInvisible: false,
    userAgent: "userAgentPlaceholder",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(arcaptchaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveArCaptcha().catch(console.error);

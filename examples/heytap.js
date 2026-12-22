const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  HeyTapRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveHeyTap() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  const heytapRequest = new HeyTapRequest({
    websiteURL: "https://yourwebsite.com/page-with-heytap",
    websiteKey: "your-website-key",
    userAgent: "userAgentPlaceholder",
    metadata: {
      apiServer: "captcha-sec.heytapmobi.com",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(heytapRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveHeyTap().catch(console.error);

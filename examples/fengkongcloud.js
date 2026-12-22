const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  FengkongCloudRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveFengkongCloud() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  const fengkongcloudRequest = new FengkongCloudRequest({
    websiteURL: "https://yourwebsite.com/page-with-fengkongcloud",
    websiteKey: "your-website-key",
    userAgent: "userAgentPlaceholder",
    metadata: {
      apiJsUrl: "https://castatic.fengkongcloud.com/pr/vX.X.X/smcp.min.js",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(fengkongcloudRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveFengkongCloud().catch(console.error);

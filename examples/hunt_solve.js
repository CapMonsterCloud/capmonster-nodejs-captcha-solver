const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  HuntRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveHunt() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // HUNT can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const huntRequest = new HuntRequest({
    websiteURL: "https://yourwebsite.com/page-with-hunt",
    userAgent: "userAgentPlaceholder",
    metadata: {
      apiGetLib: "your-api-get-lib-url",
      data: "your-site-meta-token",
    },
    proxy,
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(huntRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveHunt().catch(console.error);

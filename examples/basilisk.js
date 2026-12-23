const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  BasiliskRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveBasilisk() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let basiliskRequest = new BasiliskRequest({
    websiteURL: "https://yourwebsite.com/page-with-basilisk",
    websiteKey: "your-website-key",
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

  basiliskRequest = new BasiliskRequest({
    websiteURL: "https://yourwebsite.com/page-with-basilisk",
    websiteKey: "your-website-key",
    proxy,
    userAgent: "userAgentPlaceholder",
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(basiliskRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveBasilisk().catch(console.error);

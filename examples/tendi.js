const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  TenDIRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveTenDI() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let tenDIRequest = new TenDIRequest({
    websiteURL: "https://yourwebsite.com/page-with-tendi",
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

  tenDIRequest = new TenDIRequest({
    websiteURL: "https://yourwebsite.com/page-with-tendi",
    websiteKey: "your-website-key",
    proxy,
    userAgent: "userAgentPlaceholder",
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(tenDIRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveTenDI().catch(console.error);

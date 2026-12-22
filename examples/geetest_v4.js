const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  GeeTestRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveGeeTest() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // GeeTest V4: captcha_id (sent as gt) and initParameters with riskType
  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let geetestRequest = new GeeTestRequest({
    websiteURL: "https://yourwebsite.com/page-with-geetest",
    gt: "your-captcha-id",
    version: 4,
    initParameters: {
      riskType: "slide",
    },
  });

  // Example with your own proxy
  // Uncomment this block if you want to use your own proxy
  /*
  const proxy = {
    proxyType: "https",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  geetestRequest = new GeeTestRequest({
    websiteURL: "https://yourwebsite.com/page-with-geetest",
    gt: "your-captcha-id",
    version: 4,
    initParameters: {
      riskType: "slide",
    },
    proxy,
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(geetestRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveGeeTest().catch(console.error);

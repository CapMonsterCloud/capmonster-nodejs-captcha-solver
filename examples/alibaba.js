const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  AlibabaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveAlibaba() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let alibabaRequest = new AlibabaRequest({
    websiteURL: "https://yourwebsite.com/page-with-alibaba",
    userAgent: "userAgentPlaceholder",
    metadata: {
      sceneId: "your-scene-id",
      prefix: "your-prefix",
    },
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

  alibabaRequest = new AlibabaRequest({
    websiteURL: "https://yourwebsite.com/page-with-alibaba",
    userAgent: "userAgentPlaceholder",
    metadata: {
      sceneId: "your-scene-id",
      prefix: "your-prefix",
    },
    proxy,
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(alibabaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveAlibaba().catch(console.error);

const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  DataDomeRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveDataDome() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // DataDome can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const datadomeRequest = new DataDomeRequest({
    websiteURL: "https://yourwebsite.com/page-with-datadome",
    userAgent: "userAgentPlaceholder",
    proxy,
    metadata: {
      captchaUrl: "your-captcha-url",
      datadomeVersion: "new",
      datadomeCookie: "your-datadome-cookie",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(datadomeRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveDataDome().catch(console.error);

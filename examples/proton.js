const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ProtonRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveProton() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Proton Captcha can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const protonRequest = new ProtonRequest({
    websiteURL: "https://yourwebsite.com/page-with-proton",
    metadata: {
      HumanVerificationToken: "your-verification-token",
      pageAction: "login",
    },
    userAgent: "userAgentPlaceholder",
    proxy,
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(protonRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveProton().catch(console.error);

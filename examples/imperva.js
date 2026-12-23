const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ImpervaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveImperva() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Imperva (Incapsula) can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const impervaRequest = new ImpervaRequest({
    websiteURL: "https://yourwebsite.com/page-with-imperva",
    metadata: {
      incapsulaScriptUrl:
        "_Incapsula_Resource?SWJIYLWA=1234567890abcdef1234567890abcdef",
      incapsulaCookies:
        "incap_ses_1234_5678901=testSessionValue1234567890abcdef==; " +
        "visid_incap_5678901=testVisitorValue1234567890abcdef==;",
    },
    proxy,
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(impervaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveImperva().catch(console.error);

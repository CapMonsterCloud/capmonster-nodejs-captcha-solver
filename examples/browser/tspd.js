import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  TSPDRequest,
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // TSPD can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const tspdRequest = new TSPDRequest({
    websiteURL: "https://yourwebsite.com/page-with-tspd",
    userAgent: "userAgentPlaceholder",
    metadata: {
      tspdCookie:
        "TS386a400d029=08...010245; TS386a400d029=08...01a06e; TS386a400d078=08...dbb3b0c; TSd2154684027=08...1944",
      htmlPageBase64: "your_html_page_base64",
    },
    proxy,
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(tspdRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

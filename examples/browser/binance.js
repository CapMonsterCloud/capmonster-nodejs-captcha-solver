import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  BinanceRequest,
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // Basic example without a proxy
  // CapMonster Cloud uses its own proxies automatically
  let binanceRequest = new BinanceRequest({
    websiteURL: "https://yourwebsite.com/page-with-binance-captcha",
    websiteKey: "your-website-key",
    validateId: "your-validate-id",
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

  binanceRequest = new BinanceRequest({
    websiteURL: "https://yourwebsite.com/page-with-binance-captcha",
    websiteKey: "your-website-key",
    validateId: "your-validate-id",
    proxy,
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(binanceRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

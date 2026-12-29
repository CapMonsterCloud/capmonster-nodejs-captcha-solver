import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  TurnstileRequest,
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
  let turnstileRequest = new TurnstileRequest({
    websiteURL: "https://yourwebsite.com/page-with-cf-challenge",
    websiteKey: "your-website-key",
    data: "your-data",
    pageAction: "managed",
    cloudflareTaskType: "token",
    pageData: "your-page-data",
    userAgent: "userAgentPlaceholder",
    // Optional: base64 of the whole <script> tag that sets window._cf_chl_opt on the challenge page
    // chlOptScript: "base64-of-script-tag",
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

  turnstileRequest = new TurnstileRequest({
    websiteURL: "https://yourwebsite.com/page-with-cf-challenge",
    websiteKey: "your-website-key",
    proxy,
    data: "your-data",
    pageAction: "managed",
    cloudflareTaskType: "token",
    pageData: "your-page-data",
    userAgent: "userAgentPlaceholder",
    // chlOptScript: "base64-of-script-tag",
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(turnstileRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

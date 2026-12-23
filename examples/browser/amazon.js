import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  AmazonRequest,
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
  let amazonRequest = new AmazonRequest({
    websiteURL: "https://yourwebsite.com/page-with-aws-waf",
    websiteKey: "your-website-key",
    challengeScript: "your-challenge-script-url",
    captchaScript: "your-captcha-script-url",
    context: "your-context",
    iv: "your-iv",
    // Set to false to get existingToken and captchaVoucher
    // Set to true to get cookies
    cookieSolution: false,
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

  amazonRequest = new AmazonRequest({
    websiteURL: "https://yourwebsite.com/page-with-aws-waf",
    websiteKey: "your-website-key",
    challengeScript: "your-challenge-script-url",
    captchaScript: "your-captcha-script-url",
    context: "your-context",
    iv: "your-iv",
    proxy,
    userAgent: "userAgentPlaceholder",
    // Set to false to get existingToken and captchaVoucher
    // Set to true to get cookies
    cookieSolution: false,
  });
  */

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(amazonRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

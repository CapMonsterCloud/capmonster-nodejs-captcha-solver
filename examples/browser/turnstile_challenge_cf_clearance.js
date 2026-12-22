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

  // Cloudflare cf_clearance can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const turnstileRequest = new TurnstileRequest({
    websiteURL: "https://yourwebsite.com/page-with-cf-challenge",
    websiteKey: "your-website-key",
    cloudflareTaskType: "cf_clearance",
    proxy,
    htmlPageBase64: "your_html_page_base64",
    userAgent: "userAgentPlaceholder",
  });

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

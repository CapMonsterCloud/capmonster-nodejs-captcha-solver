import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  FunCaptchaRequest,
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // FunCaptcha can only be solved with your own proxy
  const proxy = {
    proxyType: "http",
    proxyAddress: "123.45.67.89",
    proxyPort: 8080,
    proxyLogin: "username",
    proxyPassword: "password",
  };

  const funCaptchaRequest = new FunCaptchaRequest({
    websiteURL: "https://yourwebsite.com/page-with-funcaptcha",
    websitePublicKey: "your-website-public-key",
    funcaptchaApiJSSubdomain: "your-funcaptcha-api-subdomain",
    data: '{"blob":"your-blob-value"}',
    proxy,
    userAgent: "userAgentPlaceholder",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(funCaptchaRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

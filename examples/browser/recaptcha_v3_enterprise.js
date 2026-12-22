import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  RecaptchaV3EnterpriseRequest
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for RecaptchaV3EnterpriseRequest
  const recaptcha3EnterpriseRequest = new RecaptchaV3EnterpriseRequest({
    websiteURL: "https://yourwebsite.com/page-with-recaptcha",
    websiteKey: "your-website-key",
    minScore: 0.7,
    pageAction: "your-page-action",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(recaptcha3EnterpriseRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageRecaptchaRequest,
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ComplexImageRecaptchaRequest
  const complexImageRequest = new ComplexImageRecaptchaRequest({
    imageUrls: [
      "your-image-url",
    ],
    // Replace with your own values
    metaData: {
      Task: "Select all images with a fire hydrant",
      Grid: "3x3",
    },
    websiteURL: "https://yourwebsite.com/page-with-recaptcha",
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(complexImageRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

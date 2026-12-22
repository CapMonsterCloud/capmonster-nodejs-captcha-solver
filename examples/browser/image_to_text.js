import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ImageToTextRequest,
  // Import CapMonsterModules if you need a specific module
  CapMonsterModules
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ImageToTextRequest
  const imageToTextRequest = new ImageToTextRequest({
    body: "your_image_base64",

    // Optionally specify additional parameters
    CapMonsterModule: CapMonsterModules.Yandex,
    recognizingThreshold: 80,
    Case: true,
    numeric: 0,
    math: false,
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(imageToTextRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

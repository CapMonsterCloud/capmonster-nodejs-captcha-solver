const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ImageToTextRequest,
  // Import CapMonsterModules if you need a specific module
  CapMonsterModules,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveImageToText() {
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
}

solveImageToText().catch(console.error);

const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageTaskRecognitionRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveDli() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ComplexImageTaskRecognitionRequest
  const dliRequest = new ComplexImageTaskRecognitionRequest({
    imagesBase64: ["your_image_base64"],
    metaData: {
      Task: "dli",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(dliRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveDli().catch(console.error);

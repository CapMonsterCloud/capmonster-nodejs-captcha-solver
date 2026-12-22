const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageTaskRecognitionRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveOoclRotateDoubleNew() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ComplexImageTaskRecognitionRequest
  const ooclRequest = new ComplexImageTaskRecognitionRequest({
    imagesBase64: [
      "background_base64",
      "ring_base64",
      "circle_base64",
    ],
    metaData: {
      Task: "oocl_rotate_double_new",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(ooclRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solveOoclRotateDoubleNew().catch(console.error);

const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageTaskRecognitionRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solvePortugalTextFindIcon() {
  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ComplexImageTaskRecognitionRequest
  const portugalTextFindIconRequest = new ComplexImageTaskRecognitionRequest({
    imagesBase64: ["your_image_base64"],
    metaData: {
      Task: "portugal_text_find_icon",
      TaskArgument: "Encontre o(a) avi\u00E3o.",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(portugalTextFindIconRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
}

solvePortugalTextFindIcon().catch(console.error);

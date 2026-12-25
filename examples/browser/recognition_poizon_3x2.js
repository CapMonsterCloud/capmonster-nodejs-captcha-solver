import {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageTaskRecognitionRequest,
} from "@zennolab_com/capmonstercloud-client";

document.addEventListener("DOMContentLoaded", async () => {
  // The key is read from process.env.CAPMONSTER_API_KEY (a bundler substitutes it).
  // Anyone who opens the page can see this key: in production, send the requests through your own server.
  const API_KEY = process.env.CAPMONSTER_API_KEY;

  const client = CapMonsterCloudClientFactory.Create(
    new ClientOptions({ clientKey: API_KEY }),
  );

  // No proxy is required for ComplexImageTaskRecognitionRequest
  const poizonRequest = new ComplexImageTaskRecognitionRequest({
    // Exactly seven images: the word image, then grid cells 1-6 (the empty cell included)
    imagesBase64: [
      "your_word_image_base64",
      "your_cell_1_base64",
      "your_cell_2_base64",
      "your_cell_3_base64",
      "your_cell_4_base64",
      "your_cell_5_base64",
      "your_cell_6_base64",
    ],
    metaData: {
      Task: "poizon_3x2",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(poizonRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  // solution.answer holds the number of the matching cell (1-6), e.g. [6]
  console.log("Solution:", result.solution);
});

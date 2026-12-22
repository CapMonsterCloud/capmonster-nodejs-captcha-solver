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
  const billsAudioRequest = new ComplexImageTaskRecognitionRequest({
    imagesBase64: ["your_audio_base64"],
    metaData: {
      Task: "bills_audio",
      PayloadType: "Audio",
    },
  });

  // Optionally check the balance
  const balance = await client.getBalance();
  console.log("Balance:", balance);

  const result = await client.Solve(billsAudioRequest);
  if (result.error) {
    console.error("Error:", result.error);
    return;
  }
  console.log("Solution:", result.solution);
});

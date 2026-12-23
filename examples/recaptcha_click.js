const {
  CapMonsterCloudClientFactory,
  ClientOptions,
  ComplexImageRecaptchaRequest,
} = require("@zennolab_com/capmonstercloud-client");

const API_KEY = process.env.CAPMONSTER_API_KEY;

async function solveComplexImageRecaptcha() {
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
}

solveComplexImageRecaptcha().catch(console.error);

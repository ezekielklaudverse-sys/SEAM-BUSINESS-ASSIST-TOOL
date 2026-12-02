/// <reference types="sst" />

export default $config({
  app(input) {
    return {
      name: "seam",
      home: "aws",
      region: "eu-north-1",
      providers: {
        aws: { region: "eu-north-1" },
      },
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: input?.stage === "production",
    };
  },
  async run() {
    const app = new sst.aws.Nextjs("BusinessAssistApp", {
      domain: undefined,
      environment: {
        AWS_REGION: "eu-north-1",
        DEMO_MODE: "true",
      },
    });

    return {
      url: app.url,
    };
  },
});

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["@aws-sdk/client-bedrock-runtime", "@aws-sdk/client-s3"],
};

export default nextConfig;

import { BedrockAgentRuntimeClient, RetrieveAndGenerateCommand } from "@aws-sdk/client-bedrock-agent-runtime";
import { S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { PutObjectCommand } from "@aws-sdk/client-s3";

export const awsRegion = process.env.AWS_REGION || "us-east-1";
export const bedrockKnowledgeBaseId = process.env.BEDROCK_KNOWLEDGE_BASE_ID;
export const documentsBucket = process.env.DOCUMENTS_BUCKET;

export function bedrockConfigured() {
  return Boolean(bedrockKnowledgeBaseId);
}

export async function answerFromKnowledgeBase(question: string, tenantId: string) {
  if (!bedrockKnowledgeBaseId) throw new Error("BEDROCK_KNOWLEDGE_BASE_ID is not configured.");
  const client = new BedrockAgentRuntimeClient({ region: awsRegion });
  const result = await client.send(new RetrieveAndGenerateCommand({
    input: { text: question },
    retrieveAndGenerateConfiguration: {
      type: "KNOWLEDGE_BASE",
      knowledgeBaseConfiguration: {
        knowledgeBaseId: bedrockKnowledgeBaseId,
        modelArn: process.env.BEDROCK_MODEL_ARN,
        retrievalConfiguration: {
          vectorSearchConfiguration: {
            filter: { equals: { key: "tenant_id", value: tenantId } },
          },
        },
      },
    },
  }));
  const answer = result.output?.text?.trim();
  if (!answer) throw new Error("Bedrock returned an empty answer.");
  return { answer, citations: result.citations?.length ?? 0 };
}

export async function createDocumentUploadUrl(fileName: string, contentType: string, size: number, tenantId: string) {
  if (!documentsBucket) throw new Error("DOCUMENTS_BUCKET is not configured.");
  const s3 = new S3Client({ region: awsRegion });
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120);
  const key = `businesses/${tenantId}/documents/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const command = new PutObjectCommand({ Bucket: documentsBucket, Key: key, ContentType: contentType, ContentLength: size, ServerSideEncryption: "AES256" });
  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 });
  const metadataKey = `${key}.metadata.json`;
  const metadataCommand = new PutObjectCommand({
    Bucket: documentsBucket,
    Key: metadataKey,
    ContentType: "application/json",
    ServerSideEncryption: "AES256",
    Body: JSON.stringify({ metadataAttributes: { tenant_id: tenantId } }),
  });
  const metadataUrl = await getSignedUrl(s3, metadataCommand, { expiresIn: 300 });
  return { uploadUrl, metadataUrl, key };
}

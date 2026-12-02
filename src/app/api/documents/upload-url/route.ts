import { NextResponse } from "next/server";
import { createDocumentUploadUrl, documentsBucket } from "@/lib/aws";
import { getAuthenticatedTenant } from "@/lib/auth";

export const runtime = "nodejs";
const allowedTypes = new Set(["application/pdf", "text/plain", "text/csv", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword"]);
const maxBytes = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || !("fileName" in body) || typeof body.fileName !== "string" || !("contentType" in body) || typeof body.contentType !== "string" || !("size" in body) || typeof body.size !== "number") {
      return NextResponse.json({ error: "File name, content type, and size are required." }, { status: 400 });
    }
    if (!allowedTypes.has(body.contentType) || body.size < 1 || body.size > maxBytes) {
      return NextResponse.json({ error: "Supported files are PDF, DOCX, TXT, and CSV up to 10 MB." }, { status: 400 });
    }
    if (!documentsBucket) return NextResponse.json({ error: "Secure S3 uploads are not configured. Configure DOCUMENTS_BUCKET and AWS credentials." }, { status: 503 });
    const tenantId = await getAuthenticatedTenant(request);
    if (!tenantId) return NextResponse.json({ error: "Sign in with your business account before uploading documents." }, { status: 401 });
    const result = await createDocumentUploadUrl(body.fileName, body.contentType, body.size, tenantId);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload URL creation failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Unable to prepare a secure upload." }, { status: 502 });
  }
}

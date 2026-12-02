import { NextResponse } from "next/server";
import { answerFromKnowledgeBase, bedrockConfigured } from "@/lib/aws";
import { getAuthenticatedTenant } from "@/lib/auth";

export const runtime = "nodejs";

function demoAnswer(question: string) {
  const q = question.toLowerCase();
  if (/price|cost|how much|pricing/.test(q)) return "Our cuts start at $65, and color services start at $120. The exact price depends on your hair and the service — want me to help you find the right option?";
  if (/hour|open|close|when/.test(q)) return "We’re open Tuesday through Saturday, 9am to 6pm. We’re closed Sundays and Mondays. Hope we can see you soon!";
  if (/cancel|reschedul|policy/.test(q)) return "We ask for at least 24 hours’ notice if you need to cancel or reschedule. Give us a call and we’ll be happy to help.";
  if (/book|appointment|availab/.test(q)) return "We’d love to see you! Please call the salon to book an appointment. Our team can help you find a time that works.";
  if (/service|offer|do you/.test(q)) return "We offer haircuts, color, styling, and nourishing treatments. Is there something specific you had in mind?";
  return "Thanks for reaching out! I can help with our salon services, pricing, hours, and cancellation policy. What would you like to know?";
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || !("message" in body) || typeof body.message !== "string") {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }
    const message = body.message.trim();
    if (!message || message.length > 2000) return NextResponse.json({ error: "Message must be between 1 and 2,000 characters." }, { status: 400 });
    if (bedrockConfigured()) {
      const tenantId = await getAuthenticatedTenant(request);
      if (!tenantId) return NextResponse.json({ error: "Sign in with your business account to use the connected assistant." }, { status: 401 });
      const result = await answerFromKnowledgeBase(message, tenantId);
      return NextResponse.json({ answer: result.answer, mode: "bedrock", citations: result.citations });
    }
    if (process.env.DEMO_MODE !== "false") return NextResponse.json({ answer: demoAnswer(message), mode: "demo" });
    return NextResponse.json({ error: "AI is not configured. Set up a Bedrock Knowledge Base to enable responses." }, { status: 503 });
  } catch (error) {
    console.error("Chat request failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "The assistant could not respond right now. Please try again." }, { status: 502 });
  }
}

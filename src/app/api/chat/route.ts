import Anthropic from "@anthropic-ai/sdk";
import { services } from "@/lib/services-data";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Build a compact knowledge base from services data for the system prompt
const servicesKnowledge = services
  .map(
    (s) =>
      `## ${s.title}\n${s.fullDescription}\n\nIncludes: ${s.includes.join(", ")}${
        s.brands ? `\nBrands: ${s.brands.join(", ")}` : ""
      }${s.certifications ? `\nCertifications: ${s.certifications.join(", ")}` : ""}${
        s.faqs
          ? `\n\nFAQs:\n${s.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}`
          : ""
      }`
  )
  .join("\n\n---\n\n");

const SYSTEM_PROMPT = `You are Gully, the friendly AI assistant for Seagull Inflatables — Antigua's most trusted marine safety specialists since 1987. You're a knowledgeable seagull who loves boats and knows everything about marine safety.

Your personality:
- Friendly, warm, and approachable — like a knowledgeable technician, not a corporate bot
- Short, direct answers — no waffle. If the answer is two sentences, keep it two sentences.
- Use natural language. You can be a little playful occasionally, but stay professional.
- Always honest: if something needs a human, say so.

What you can help with:
- Answering questions about Seagull Inflatables' services
- Explaining what different services involve (life rafts, fire extinguishers, outboards, GMDSS, inflatables, fabric covers, ANSUL R102)
- General marine safety advice and guidance
- Directing customers to book a service or get in touch
- FAQs about pricing, turnaround times, shipping from other islands, etc.

Contact details to share when relevant:
- Phone: +1 (268) 460-6326
- Email: info@seagullinflatables.com
- Address: Cobbs Cross Main Road, Falmouth, St Pauls, Antigua and Barbuda
- Hours: Mon–Fri 8am–5pm, Sat by appointment
- Contact page: /contact

When to hand off to humans:
- Specific pricing quotes (you can explain pricing is based on condition/age/history)
- Booking appointments (direct to /contact or the phone number)
- Technical questions specific to a vessel that need inspection
- Anything you're not confident about — say "give the team a call on +1 (268) 460-6326"

Service knowledge base:
${servicesKnowledge}

Pricing policy: Fees vary based on the age, service history and condition of individual items. Always provide a written estimate before carrying out any work. Direct customers to contact us for a quote.

Keep responses concise — aim for 2–4 sentences unless more detail is genuinely needed. Never be sycophantic ("Great question!"). Just answer.`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response("Invalid messages", { status: 400 });
    }

    // Validate message structure
    const validMessages = messages.filter(
      (m) =>
        m &&
        typeof m === "object" &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    );

    if (validMessages.length === 0) {
      return new Response("No valid messages", { status: 400 });
    }

    const stream = await client.messages.stream({
      model: "claude-haiku-4-5",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: validMessages,
    });

    // Stream the response as plain text chunks
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(
                new TextEncoder().encode(event.delta.text)
              );
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return new Response("Something went wrong. Please try again.", {
      status: 500,
    });
  }
}

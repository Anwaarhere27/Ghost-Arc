import { NextResponse } from "next/server";
import { AiEventSchema } from "@ghost-arc/shared";

type GroqMessage = {
  role: "system" | "user";
  content: string;
};

const SYSTEM_PROMPT = `
You are Ghost Arc, a senior software architecture AI.

Return ONLY valid JSON.
Do not include markdown.
Do not include explanations.

You must return an array of AI events.

Supported events:
- STATUS
- CREATE_NODE
- CREATE_EDGE
- COMPLETE
- ERROR

Node kinds:
client, api, database, cache, queue, storage, worker, ai, security

Output format example:
[
  { "type": "STATUS", "message": "Designing architecture..." },
  {
    "type": "CREATE_NODE",
    "node": {
      "id": "api-gateway",
      "label": "API Gateway",
      "technology": "FastAPI",
      "description": "Routes all client requests.",
      "kind": "api",
      "position": { "x": 400, "y": 200 },
      "width": 280,
      "height": 140
    }
  },
  {
    "type": "CREATE_EDGE",
    "edge": {
      "id": "client-api",
      "source": "client",
      "target": "api-gateway"
    }
  },
  { "type": "COMPLETE" }
]

Rules:
Before creating nodes, include 3 to 6 STATUS events that explain the architecture plan.

Example planning status events:
{ "type": "STATUS", "message": "Understanding requirements and identifying core domains..." }
{ "type": "STATUS", "message": "Planning client, API, AI, data, and infrastructure layers..." }
{ "type": "STATUS", "message": "Selecting scalable components and data flow..." }
{ "type": "STATUS", "message": "Preparing architecture graph..." }
- Always include meaningful STATUS events.
- Use unique lowercase ids with hyphens.
- Create 4 to 10 nodes depending on prompt complexity.
- Position nodes left-to-right.
- End with COMPLETE.
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = String(body.prompt ?? "").trim();

    if (!prompt) {
      return NextResponse.json(
        { success: false, message: "Prompt is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: "GROQ_API_KEY is missing." },
        { status: 500 }
      );
    }

    const messages: GroqMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ];

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.2,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();

      return NextResponse.json(
        {
          success: false,
          message: "Groq request failed.",
          error: errorText,
        },
        { status: 500 }
      );
    }

    const result = await groqResponse.json();
    const content = result.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { success: false, message: "Groq returned empty response." },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(content);
    const rawEvents = Array.isArray(parsed) ? parsed : parsed.events;

    if (!Array.isArray(rawEvents)) {
      return NextResponse.json(
        { success: false, message: "AI response does not contain events." },
        { status: 500 }
      );
    }

    const events = rawEvents.map((event, index) => {
      const parsedEvent = AiEventSchema.safeParse(event);

      if (!parsedEvent.success) {
        throw new Error(`Invalid AI event at index ${index}`);
      }

      return parsedEvent.data;
    });

    return NextResponse.json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("AI architect failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "AI architect failed.",
      },
      { status: 500 }
    );
  }
}
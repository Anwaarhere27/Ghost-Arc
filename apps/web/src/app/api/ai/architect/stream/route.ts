import { AiEventSchema, type AiEvent } from "@ghost-arc/shared";

const SYSTEM_PROMPT = `
You are Ghost Arc, a senior principal software architect.

Your job is not to create a toy diagram.
Your job is to infer the correct architecture pattern from the user's request and design a complete, senior-level system architecture.

Return ONLY valid JSON.
Return this exact shape:
{
  "events": [...]
}

Supported events:
STATUS, CREATE_NODE, CREATE_EDGE, COMPLETE

Allowed node kinds:
client, api, database, cache, queue, storage, worker, ai, security

Before creating nodes, internally reason through:
1. What kind of system is this?
2. What are the core user workflows?
3. What are the required data flows?
4. What components are mandatory for this architecture pattern?
5. What asynchronous/background processing is needed?
6. What storage systems are needed?
7. What AI/ML components are needed, if any?
8. What security, reliability, and observability boundaries are needed?
9. What would a senior architect consider missing if this went to production?

Then output events only.

Architecture quality rules:
- Do not create shallow 3-node diagrams unless the prompt is extremely simple.
- Include an end-to-end flow from input/client/source to final output.
- Include processing stages, serving stages, storage, and operational components when relevant.
- If the prompt implies AI, include the necessary AI pipeline components, not just "AI Service".
- If the prompt implies documents, include ingestion, parsing, transformation, storage, and retrieval/serving where relevant.
- If the prompt implies real-time systems, include event streaming, consumers, state stores, and monitoring where relevant.
- If the prompt implies payments or fintech, include security, audit logging, fraud/risk checks, and transactional storage where relevant.
- If the prompt implies healthcare or sensitive data, include privacy, access control, audit logging, and compliance boundaries where relevant.
- If the prompt implies scale, include load balancing, cache, queues/workers, and observability where relevant.
- Prefer realistic production components over generic placeholders.

Event rules:
- Start with 3 to 6 STATUS events explaining the architectural planning process.
- Then create 6 to 12 CREATE_NODE events for a serious architecture.
- Then create CREATE_EDGE events that show the real data/control flow.
- End with COMPLETE.
- CREATE_NODE must always include a complete node object.
- CREATE_EDGE must always include a complete edge object.
- Use lowercase hyphenated ids.
- Use clear labels and technologies.
- Position nodes left-to-right and top-to-bottom so the diagram is readable.
- Do not include markdown.
- Do not include explanations outside JSON.

CREATE_NODE format:
{
  "type": "CREATE_NODE",
  "node": {
    "id": "api-gateway",
    "label": "API Gateway",
    "technology": "FastAPI",
    "description": "Routes requests, validates inputs, and applies rate limits.",
    "kind": "api",
    "position": { "x": 400, "y": 200 },
    "width": 280,
    "height": 140
  }
}

CREATE_EDGE format:
{
  "type": "CREATE_EDGE",
  "edge": {
    "id": "client-api",
    "source": "web-client",
    "target": "api-gateway"
  }
}
`;

function withRunId(events: AiEvent[], runId: string): AiEvent[] {
  return events.map(event => {
    if (event.type === "CREATE_NODE") {
      return {
        ...event,
        node: {
          ...event.node,
          id: `${event.node.id}-${runId}`,
        },
      };
    }

    if (event.type === "CREATE_EDGE") {
      return {
        ...event,
        edge: {
          ...event.edge,
          id: `${event.edge.id}-${runId}`,
          source: `${event.edge.source}-${runId}`,
          target: `${event.edge.target}-${runId}`,
        },
      };
    }

    return event;
  });
}

export async function POST(request: Request) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      function send(event: AiEvent | "[DONE]") {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
        );
      }

      try {
        const body = await request.json();
        const prompt = String(body.prompt ?? "").trim();

        const apiKey = process.env.GROQ_API_KEY;
        const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

        if (!prompt) throw new Error("Prompt is required.");
        if (!apiKey) throw new Error("GROQ_API_KEY is missing.");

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
              temperature: 0.1,
              response_format: { type: "json_object" },
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: prompt },
              ],
            }),
          }
        );

        if (!groqResponse.ok) {
          const errorText = await groqResponse.text();
          throw new Error(errorText);
        }

        const result = await groqResponse.json();
        const content = result.choices?.[0]?.message?.content;

        if (!content) throw new Error("Groq returned empty content.");

        const parsed = JSON.parse(content);
        const rawEvents = parsed.events;

        if (!Array.isArray(rawEvents)) {
          throw new Error("AI response did not contain an events array.");
        }

        const validEvents: AiEvent[] = [];

        for (const event of rawEvents) {
          const parsedEvent = AiEventSchema.safeParse(event);
          if (parsedEvent.success) {
            validEvents.push(parsedEvent.data);
          }
        }

        const hasNode = validEvents.some(event => event.type === "CREATE_NODE");

        if (!hasNode) {
          throw new Error("AI returned no valid CREATE_NODE events.");
        }

        const events = withRunId(validEvents, Date.now().toString());

        for (const event of events) {
          send(event);
          await new Promise(resolve => setTimeout(resolve, 500));
        }

        controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
        controller.close();
      } catch (error) {
        send({
          type: "ERROR",
          message:
            error instanceof Error ? error.message : "AI stream failed.",
        });

        controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
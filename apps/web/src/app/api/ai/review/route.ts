import {
  ArchitectureReviewSchema,
  type ArchitectureReview,
} from "@ghost-arc/shared";

const REVIEW_PROMPT = `
You are a Principal Software Architect.

Review the supplied software architecture.

Evaluate:

- production readiness
- scalability
- security
- reliability
- missing components
- architectural risks

Return ONLY JSON.

{
  "score": 8.5,
  "strengths": [],
  "missing": [],
  "risks": [],
  "recommendations": []
}
`;

export async function POST(request: Request) {
  try {
    const { prompt, nodes } = await request.json();

    const apiKey = process.env.GROQ_API_KEY;
    const model =
      process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: {
            type: "json_object",
          },
          messages: [
            {
              role: "system",
              content: REVIEW_PROMPT,
            },
            {
              role: "user",
              content: JSON.stringify({
                originalPrompt: prompt,
                architecture: nodes,
              }),
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const json = await response.json();

    const content =
      json.choices?.[0]?.message?.content;

    const review =
      ArchitectureReviewSchema.parse(JSON.parse(content));

    return Response.json(review satisfies ArchitectureReview);
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Review failed",
      },
      {
        status: 500,
      }
    );
  }
}
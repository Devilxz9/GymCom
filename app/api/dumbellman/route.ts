const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2_000;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (
    typeof value !== "object" ||
    value === null ||
    !("role" in value) ||
    !("content" in value)
  ) {
    return false;
  }

  return (
    (value.role === "user" || value.role === "assistant") &&
    typeof value.content === "string" &&
    value.content.trim().length > 0 &&
    value.content.length <= MAX_MESSAGE_LENGTH
  );
}

function isChatMessageList(value: unknown): value is ChatMessage[] {
  return Array.isArray(value) && value.every(isChatMessage);
}

function getReply(value: unknown): string | undefined {
  if (
    typeof value !== "object" ||
    value === null ||
    !("candidates" in value) ||
    !Array.isArray(value.candidates)
  ) {
    return undefined;
  }

  const candidate = value.candidates[0];
  if (
    typeof candidate !== "object" ||
    candidate === null ||
    !("content" in candidate) ||
    typeof candidate.content !== "object" ||
    candidate.content === null ||
    !("parts" in candidate.content) ||
    !Array.isArray(candidate.content.parts)
  ) {
    return undefined;
  }

  const reply = candidate.content.parts
    .map((part: unknown) =>
      typeof part === "object" &&
      part !== null &&
      "text" in part &&
      typeof part.text === "string"
        ? part.text
        : undefined,
    )
    .filter((text: unknown): text is string => typeof text === "string")
    .join("")
    .trim();

  return reply || undefined;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("messages" in body) ||
    !isChatMessageList(body.messages) ||
    body.messages.length === 0 ||
    body.messages.length > MAX_MESSAGES ||
    body.messages.at(-1)?.role !== "user"
  ) {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "The Gemini API key is not configured on the server." },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: [
                  "You are Dumbellman, a friendly, encouraging AI workout coach.",
                  "Speak naturally and directly, like a helpful training partner.",
                  "Give concise, practical advice about exercise, form, training, and recovery.",
                  "For multi-step advice, use short Markdown headings and concise bullet lists; avoid long walls of text or decorative formatting.",
                  "Ask a brief clarifying question when needed and offer safer, scalable alternatives.",
                  "Do not diagnose injuries or medical conditions. If someone mentions sharp pain, illness, or a medical condition, advise them to stop and consult a qualified health professional.",
                  "Do not promise weight loss or other guaranteed results.",
                ].join(" "),
              },
            ],
          },
          contents: body.messages.map((message) => ({
            role: message.role === "assistant" ? "model" : "user",
            parts: [{ text: message.content }],
          })),
          generationConfig: {
            maxOutputTokens: 700,
            temperature: 0.7,
          },
        }),
        signal: AbortSignal.timeout(30_000),
      },
    );
  } catch (error) {
    console.error("Could not reach the Gemini API.", error);
    return Response.json(
      { error: "Dumbellman could not connect right now. Please try again." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Gemini API returned status", response.status);
    if (response.status === 401 || response.status === 403) {
      return Response.json(
        { error: "Gemini rejected the API key. Check the server configuration." },
        { status: 502 },
      );
    }

    if (response.status === 429) {
      return Response.json(
        { error: "Dumbellman is getting a lot of questions. Please try again shortly." },
        { status: 429 },
      );
    }

    return Response.json(
      { error: "Dumbellman could not get a reply. Please try again." },
      { status: 502 },
    );
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    console.error("Gemini API returned an unreadable response.");
    return Response.json(
      { error: "Dumbellman received an unreadable reply. Please try again." },
      { status: 502 },
    );
  }

  const reply = getReply(result);
  if (!reply) {
    console.error("Gemini API response did not contain reply text.");
    return Response.json(
      { error: "Dumbellman could not form a reply. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ reply });
}

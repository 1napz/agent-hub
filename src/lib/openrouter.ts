type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

interface OpenRouterRequest {
  model: string;
  messages: ChatMessage[];
  max_tokens?: number;
  temperature?: number;
  response_format?: { type: "json" | "json_object" | "text" };
}

interface OpenRouterResponse {
  choices: Array<{ message: { content: string } }>;
  usage: { total_tokens: number };
}

export async function callOpenRouter(
  request: OpenRouterRequest,
): Promise<OpenRouterResponse> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("Missing OPENROUTER_API_KEY");
  }

  const responseFormat =
    request.response_format?.type === "json"
      ? { type: "json_object" }
      : request.response_format;

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://github.com/zyntromedia/agent-hub",
      },
      body: JSON.stringify({
        ...request,
        response_format: responseFormat,
        usage: { include: true },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`OpenRouter request failed (${response.status})`);
  }

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("choices" in result) ||
    !Array.isArray(result.choices) ||
    !("usage" in result) ||
    typeof result.usage !== "object" ||
    result.usage === null ||
    !("total_tokens" in result.usage) ||
    typeof result.usage.total_tokens !== "number"
  ) {
    throw new Error("OpenRouter returned an invalid response");
  }

  const firstChoice: unknown = result.choices[0];
  if (
    typeof firstChoice !== "object" ||
    firstChoice === null ||
    !("message" in firstChoice) ||
    typeof firstChoice.message !== "object" ||
    firstChoice.message === null ||
    !("content" in firstChoice.message) ||
    typeof firstChoice.message.content !== "string"
  ) {
    throw new Error("OpenRouter returned no assistant message");
  }

  return {
    choices: [{ message: { content: firstChoice.message.content } }],
    usage: { total_tokens: result.usage.total_tokens },
  };
}

import { runAgentWithHealing } from "../lib/agent-runner";
import { smartAgent } from "../lib/smart-agent";

interface ChatRequest {
  body?: { message?: unknown };
}

interface ChatResponse {
  status(code: number): ChatResponse;
  json(body: unknown): ChatResponse;
}

interface ChatRouteApplication {
  post(
    path: string,
    handler: (request: ChatRequest, response: ChatResponse) => Promise<void>,
  ): void;
}

export function registerChatRoute(app: ChatRouteApplication): void {
  app.post("/api/chat", async (request, response) => {
    const message = request.body?.message;
    if (typeof message !== "string" || message.trim().length === 0) {
      response.status(400).json({ error: "message must be a non-empty string" });
      return;
    }

    const result = await runAgentWithHealing(smartAgent, message.trim());
    response.json({
      answer: result.content,
      meta: {
        model: result.model,
        tokens: result.usage.total_tokens,
      },
    });
  });
}

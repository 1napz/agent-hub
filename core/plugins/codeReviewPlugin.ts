import { Plugin, PluginContext, Logger } from "./types.js";
import axios from "axios";

const CODE_REVIEW_API_KEY = process.env.CODE_REVIEW_API_KEY;

if (!CODE_REVIEW_API_KEY) {
  throw new Error("CODE_REVIEW_API_KEY is not set");
}

/**
 * CodeReviewPlugin — Sends code for review to an external service.
 */
export const codeReviewPlugin: Plugin = {
  metadata: {
    id: "code-review",
    name: "Code Review Plugin",
    version: "1.0.0",
    description: "Send code for review to an external service",
    author: "Agent Hub Team",
    license: "MIT",
  },

  async initialize(ctx: PluginContext): Promise<void> {
    ctx.logger?.info(`Code Review plugin initialized for agent: ${ctx.agentId}`);
  },

  async execute(
    input: Record<string, unknown>,
    ctx: PluginContext
  ): Promise<Record<string, unknown>> {
    const code = input?.code as string;
    const language = (input?.language as string) ?? "typescript";
    const level = (input?.level as "quick" | "thorough") ?? "thorough";

    if (!code) {
      throw new Error("Missing required parameter: code");
    }

    ctx.logger?.info(
      `Sending code for review: ${language} (${level})`,
      { agentId: ctx.agentId }
    );

    try {
      const response = await axios.post(
        "https://api.codereview.com/v1/review",
        {
          code,
          language,
          level,
        },
        {
          headers: {
            Authorization: `Bearer ${CODE_REVIEW_API_KEY}`,
            "Content-Type": "application/json",
          },
          timeout: 30_000,
        }
      );

      const data = response.data;

      return {
        score: data.score,
        issues: data.issues,
        suggestions: data.suggestions,
        summary: data.summary,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const message =
        (error as any)?.response?.data?.message || (error as Error).message;
      ctx.logger?.error(`Code review failed: ${message}`, error as Error);

      throw new Error(`Code review plugin error: ${message}`);
    }
  },

  async cleanup(): Promise<void> {
    ctx.logger?.debug("Code Review plugin cleaned up");
  },
};

import { Plugin, PluginContext, Logger } from "./types.js";
import axios from "axios";

const SEARCH_API_KEY = process.env.SEARCH_API_KEY;
const SEARCH_ENGINE = process.env.SEARCH_ENGINE || "google";

if (!SEARCH_API_KEY) {
  throw new Error("SEARCH_API_KEY is not set");
}

/**
 * SearchPlugin — Executes web searches via API.
 * Supports Google and Bing via the SerpApi.
 */
export const searchPlugin: Plugin = {
  metadata: {
    id: "search",
    name: "Search Plugin",
    version: "1.0.0",
    description: "Execute web searches via SerpApi (Google/Bing)",
    author: "Agent Hub Team",
    license: "MIT",
  },

  async initialize(ctx: PluginContext): Promise<void> {
    ctx.logger?.info(`Search plugin initialized for agent: ${ctx.agentId}`);
  },

  async execute(
    input: Record<string, unknown>,
    ctx: PluginContext
  ): Promise<Record<string, unknown>> {
    const query = input?.query as string;
    const engine = (input?.engine as "google" | "bing") ?? SEARCH_ENGINE;
    const numResults = Math.min(
      (input?.numResults as number) ?? 5,
      10
    ) as number; // Max 10 results

    if (!query) {
      throw new Error("Missing required parameter: query");
    }

    ctx.logger?.info(
      `Executing search: ${query} (${engine}, ${numResults} results)`,
      { agentId: ctx.agentId }
    );

    // SerpApi search endpoint
    const apiUrl = "https://google.serper.dev/search";

    try {
      const response = await axios.post(
        apiUrl,
        {
          q: query,
          num: numResults,
        },
        {
          headers: {
            "X-API-KEY": SEARCH_API_KEY,
            "Content-Type": "application/json",
          },
          timeout: 10_000,
        }
      );

      const data = response.data;

      const results = (data.organic || []).map((item: any) => ({
        title: item.title,
        link: item.link,
        snippet: item.snippet,
      }));

      return {
        query,
        engine,
        results,
        totalResults: data.searchInformation?.totalResults ?? results.length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const message =
        (error as any)?.response?.data?.message || (error as Error).message;
      ctx.logger?.error(`Search failed: ${message}`, error as Error);

      throw new Error(`Search plugin error: ${message}`);
    }
  },

  async cleanup(): Promise<void> {
    ctx.logger?.debug("Search plugin cleaned up");
  },
};

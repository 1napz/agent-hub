import { Plugin, PluginContext, Logger } from "./types.js";
import axios from "axios";

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;

if (!SLACK_WEBHOOK_URL) {
  throw new Error("SLACK_WEBHOOK_URL is not set");
}

/**
 * SlackNotificationPlugin — Sends notifications to Slack via webhook.
 */
export const slackNotificationPlugin: Plugin = {
  metadata: {
    id: "slack-notification",
    name: "Slack Notification Plugin",
    version: "1.0.0",
    description: "Send notifications to Slack channels",
    author: "Agent Hub Team",
    license: "MIT",
  },

  async initialize(ctx: PluginContext): Promise<void> {
    ctx.logger?.info(`Slack notification plugin initialized for agent: ${ctx.agentId}`);
  },

  async execute(
    input: Record<string, unknown>,
    ctx: PluginContext
  ): Promise<Record<string, unknown>> {
    const channel = (input?.channel as string) ?? "#general";
    const text = input?.text as string;
    const blocks = input?.blocks as any[];

    if (!text) {
      throw new Error("Missing required parameter: text");
    }

    ctx.logger?.info(
      `Sending Slack notification to ${channel}`,
      { agentId: ctx.agentId }
    );

    try {
      const payload = {
        channel,
        text,
        ...(blocks && { blocks }),
      };

      const response = await axios.post(SLACK_WEBHOOK_URL, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 5_000,
      });

      const data = response.data;

      return {
        success: data.ok ?? true,
        ts: data.ts,
        message: data.message ?? "Notification sent",
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const message =
        (error as any)?.response?.data?.message || (error as Error).message;
      ctx.logger?.error(`Slack notification failed: ${message}`, error as Error);

      throw new Error(`Slack notification plugin error: ${message}`);
    }
  },

  async cleanup(): Promise<void> {
    ctx.logger?.debug("Slack notification plugin cleaned up");
  },
};

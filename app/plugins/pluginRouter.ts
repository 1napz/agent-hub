import { executeRoute } from "./executeRoute.js";
import { PluginContext, Logger } from "../plugins/types.js";

/**
 * Route plugin requests to the appropriate plugin.
 */
export class PluginRouter {
  private logger: Logger;
  private ctx: PluginContext;

  constructor(ctx: PluginContext) {
    this.ctx = ctx;
    this.logger = ctx.logger || console;
  }

  /**
   * Handle a plugin request.
   */
  async handle(
    pluginId: string,
    input: Record<string, unknown>
  ): Promise<Record<string, unknown>> {
    this.logger.info(`Routing request to plugin: ${pluginId}`);

    return executeRoute(pluginId, input, this.ctx);
  }

  /**
   * Handle a batch of plugin requests.
   */
  async handleBatch(
    requests: Array<{ pluginId: string; input: Record<string, unknown> }>
  ): Promise<Array<Record<string, unknown> | Error>> {
    const results = await Promise.allSettled(
      requests.map((req) =>
        this.handle(req.pluginId, req.input).catch((error) => {
          this.logger.error(`Batch request failed for ${req.pluginId}`, error as Error);
          return error;
        })
      )
    );

    return results.map((result) => {
      if (result.status === "fulfilled") {
        return result.value;
      } else {
        return result.reason;
      }
    });
  }
}

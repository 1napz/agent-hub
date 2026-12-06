import { PluginRegistry } from "../plugins/registry.js";
import { PluginContext, Logger } from "../plugins/types.js";

/**
 * Execute a plugin route with proper error handling and logging.
 */
export async function executeRoute(
  pluginId: string,
  input: Record<string, unknown>,
  ctx: PluginContext
): Promise<Record<string, unknown>> {
  const logger: Logger = ctx.logger || console;

  try {
    logger.info(`Executing plugin: ${pluginId}`, {
            agentId: ctx.agentId,
      sessionId: ctx.sessionId,
    });

    const registry = PluginRegistry.getInstance();
    const executor = registry.getExecutor();

    const result = await executor(pluginId, input);

    logger.info(`Plugin ${pluginId} executed successfully`, {
      agentId: ctx.agentId,
      resultKeys: Object.keys(result),
    });

    return result;
  } catch (error) {
    logger.error(`Plugin ${pluginId} execution failed`, error as Error);
    throw error;
  }
}

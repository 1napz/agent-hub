import { registry } from "./registry.js";
import { weatherPlugin } from "./weatherPlugin.js";

export async function setupPlugins(ctx: {
  agentId: string;
  sessionId: string;
  logger: {
    info: (msg: string, meta?: Record<string, unknown>) => void;
    error: (msg: string, error?: Error) => void;
    debug: (msg: string, meta?: Record<string, unknown>) => void;
  };
  config: Record<string, unknown>;
}) {
  // Register all built-in plugins
  registry.register(weatherPlugin);

  // Register any custom plugins here
  // registry.register(myCustomPlugin);

  // Initialize all plugins
  await registry.initialize({
    agentId: ctx.agentId,
    sessionId: ctx.sessionId,
    logger: ctx.logger,
    config: ctx.config,
  });

  return registry.getExecutor();
}

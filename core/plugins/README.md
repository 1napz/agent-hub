# Plugin System

## Architecture

- **Plugin Registry** — Central store for all plugins, handles lifecycle
- **Plugin Interface** — Standard contract all plugins must implement
- **Plugin Context** — Shared context (logger, agent info, config)

## Lifecycle

1. **Register** — Add plugin to registry
2. **Initialize** — Called once when hub starts
3. **Execute** — Called per request
4. **Cleanup** — Called when hub shuts down

## Adding a New Plugin

1. Create `core/plugins/myPlugin.ts`
2. Implement the `Plugin` interface
3. Register in `core/plugins/setup.ts`
4. Export from `core/plugins/index.ts`

## Example

```typescript
import { setupPlugins } from "./core/plugins";

const executor = await setupPlugins({
  agentId: "agent-001",
  sessionId: "session-abc",
  logger: console,
  config: {},
});

const result = await executor("weather", { city: "Bangkok" });
console.log(result);

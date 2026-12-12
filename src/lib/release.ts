
export const release = {
  version: import.meta.env.VITE_APP_VERSION ?? "dev",
  commit: import.meta.env.VITE_GIT_COMMIT ?? "unknown",
  environment: import.meta.env.MODE
} as const;

export function getReleaseInfo() {
  return {
    ...release,
    timestamp: new Date().toISOString()
  };
}

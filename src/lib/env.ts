
interface AppEnvironment {
  apiBaseUrl: string;
  mode: string;
}

function validateUrl(value: string): string {
  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error("Invalid VITE_API_BASE_URL");
  }

  if (
    import.meta.env.PROD &&
    url.protocol !== "https:"
  ) {
    throw new Error(
      "Production API must use HTTPS"
    );
  }

  return url.toString().replace(/\/$/, "");
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error(
    "Missing VITE_API_BASE_URL"
  );
}

export const env: AppEnvironment = {
  apiBaseUrl: validateUrl(apiBaseUrl),
  mode: import.meta.env.MODE
};

import { OpenAI } from "openai";

// CRITICAL: Never hardcode API keys. Use environment variables.
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    "OPENAI_API_KEY is not set. Set it in your .env file or as an environment variable."
  );
}

// Single instance — OpenAI SDK is designed for singleton usage
export const openai = new OpenAI({
  apiKey,
  maxRetries: 3,
  timeout: 30_000,
});

/**
 * Generate a response from OpenAI with proper error handling.
 */
export async function generateResponse({
  messages,
  model = "gpt-4o",
  temperature = 0.7,
  maxTokens = 2048,
}: {
  messages: Array<{ role: "user" | "assistant" | "system"; content: string }>;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    });

    const content = response.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("Empty response from OpenAI API");
    }

    return content.trim();
  } catch (error) {
    // Log without exposing the full API key
    console.error(
      `[OpenAI] Error: ${(error as Error).message}`,
      `Key starts with: ${
              apiKey.slice(0, 8)}...`
    );

    throw new Error(
      `OpenAI API error: ${(error as Error).message}`
    );
  }
}

/**
 * Generate an embedding vector.
 */
export async function generateEmbedding({
  text,
  model = "text-embedding-3-small",
}: {
  text: string;
  model?: string;
}): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model,
      input: text,
    });

    const embedding = response.data?.[0]?.embedding;

    if (!embedding) {
      throw new Error("Empty embedding from OpenAI API");
    }

    return embedding;
  } catch (error) {
    console.error(`[OpenAI Embedding] Error: ${(error as Error).message}`);
    throw error;
  }
}

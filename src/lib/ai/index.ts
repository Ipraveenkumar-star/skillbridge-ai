import { GeminiProvider } from "./gemini";
import type { AIProvider } from "./types";

/** The rest of the app calls getAIProvider() and never knows which vendor is behind it. */
export function getAIProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER ?? "gemini";
  if (provider === "gemini") {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error("GEMINI_API_KEY is not set");
    return new GeminiProvider(key, process.env.GEMINI_MODEL ?? "gemini-3.1-flash-lite");
  }
  throw new Error(`Unknown AI_PROVIDER: ${provider}`);
}

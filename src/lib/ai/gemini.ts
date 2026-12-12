import { AIProvider, AIProviderError } from "./types";

/** Calls the Gemini REST API. Runs on the server only; the key never reaches the browser. */
export class GeminiProvider implements AIProvider {
  constructor(
    private readonly apiKey: string,
    private readonly model: string,
  ) {}

  async generateText(prompt: string, options?: { system?: string }): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": this.apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        ...(options?.system && { systemInstruction: { parts: [{ text: options.system }] } }),
      }),
    });
    if (!res.ok) throw new AIProviderError(`Gemini request failed (${res.status})`, res.status);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof text !== "string") throw new AIProviderError("Gemini returned no text");
    return text;
  }
}

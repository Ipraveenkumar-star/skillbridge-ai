export interface AIProvider {
  /** Returns the model's text answer. Throws AIProviderError on failure. */
  generateText(prompt: string, options?: { system?: string }): Promise<string>;
}

export class AIProviderError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "AIProviderError";
  }
}

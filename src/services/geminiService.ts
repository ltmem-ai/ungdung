/**
 * Frontend service to call the Gemini API via Vercel Serverless Function.
 * This service no longer imports or initializes GoogleGenerativeAI directly.
 */

export interface GeminiResponse {
  text: string;
  error?: string;
}

export async function generateContent(prompt: string): Promise<GeminiResponse> {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `API error: ${response.status}`);
    }

    const data = await response.json();
    return { text: data.text };
  } catch (error: any) {
    console.error("Gemini service error:", error);
    return { text: "", error: error.message || "Failed to generate content" };
  }
}

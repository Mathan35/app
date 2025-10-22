import { BaseLLMProvider } from "./baseProvider.js";
import openai from "../../config/openai.js";

export class OpenAIProvider extends BaseLLMProvider {
  async extractInvoice(prompt) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: prompt }],
      temperature: 0,
    });

    const rawContent = response.choices[0].message.content;
    const jsonText = rawContent.replace(/```json\s*([\s\S]*?)\s*```/, "$1").trim();
    return JSON.parse(jsonText);
  }
}

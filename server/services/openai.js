import "dotenv/config";
import OpenAI from "openai";
import {
  DEFAULT_MODEL,
  isAllowedModel
} from "../../config/models.js";

export async function generateResponse(messages, model) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY no configurada.");
  }

  const client = new OpenAI({ apiKey });

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error("No hay mensajes.");
  }

  const selectedModel = isAllowedModel(model)
    ? model
    : DEFAULT_MODEL;

  const conversation = messages.slice(-30).map(message => {
    if (
      !["user", "assistant"].includes(message.role) ||
      typeof message.content !== "string"
    ) {
      throw new Error("Mensaje inválido.");
    }

    return {
      role: message.role,
      content: message.content.slice(0, 20000)
    };
  });

  const result = await client.chat.completions.create({
    model: selectedModel,
    messages: [
      {
        role: "system",
        content: "Eres ChatBlox IA PRO, experto en programación, HTML, CSS, JavaScript, Python y Roblox Studio. Responde en español cuando el usuario hable español. Explica el código de forma clara."
      },
      ...conversation
    ],
    temperature: 0.7
  });

  return result.choices[0]?.message?.content || "";
}

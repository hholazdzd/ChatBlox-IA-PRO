
import OpenAI from "openai";
import { DEFAULT_MODEL, isAllowedModel } from "../../config/models.js";

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  : null;

export async function generateResponse(messages, model) {
  if (!client) {
    throw new Error("OPENAI_API_KEY no configurada.");
  }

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
        content: `
Eres ChatBlox IA PRO.

Eres experto en:
- HTML
- CSS
- JavaScript
- Python
- Lua
- Roblox Studio
- Desarrollo web
- Depuración de código

Responde en español cuando el usuario
hable español.

Escribe código organizado y explica
cómo utilizarlo.

Ayuda con proyectos legales y seguros.
`
      },
      ...conversation
    ],
    temperature: 0.7
  });

  return result.choices[0]?.message?.content || "";
}

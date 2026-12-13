
export const MODELS = [
  {
    id: "gpt-4.1-mini",
    name: "GPT-4.1 Mini",
    description: "Rápido y eficiente"
  },
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    description: "Programación avanzada"
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    description: "Asistente ligero"
  }
];

export const DEFAULT_MODEL = "gpt-4.1-mini";

export function isAllowedModel(model) {
  return MODELS.some(item => item.id === model);
}

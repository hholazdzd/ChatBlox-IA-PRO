
const KEY = "chatblox_model";

export function getModel() {
  return localStorage.getItem(KEY) || "gpt-4.1-mini";
}

export function setModel(model) {
  const allowed = [
    "gpt-4.1-mini",
    "gpt-4.1",
    "gpt-4o-mini"
  ];

  if (!allowed.includes(model)) {
    throw new Error("Modelo no permitido");
  }

  localStorage.setItem(KEY,model);
}

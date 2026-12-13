
const STORAGE_KEY = "chatblox_conversations";

export function loadHistory() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
  } catch {
    return [];
  }
}

export function saveHistory(chats) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(chats)
  );
}

export function createConversation() {
  return {
    id:Date.now(),
    title:"Nuevo chat",
    messages:[],
    createdAt:new Date().toISOString()
  };
}

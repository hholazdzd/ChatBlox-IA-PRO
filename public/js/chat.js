
import { sendToAI } from "./api.js";
import { saveHistory } from "./history.js";

export function createChatController(state, render) {
  let busy = false;

  async function send(text) {
    if (busy || !text.trim()) return;

    const conversation = state.current;
    if (!conversation) return;

    conversation.messages.push({
      role:"user",
      content:text.trim()
    });

    if (conversation.title === "Nuevo chat") {
      conversation.title = text.slice(0,35);
    }

    render();
    busy = true;

    try {
      const reply = await sendToAI(
        conversation.messages,
        state.model
      );

      conversation.messages.push({
        role:"assistant",
        content:reply
      });

    } catch(error) {
      conversation.messages.push({
        role:"assistant",
        content:"Error: " + error.message
      });
    } finally {
      busy = false;
      saveHistory(state.chats);
      render();
    }
  }

  return { send, get busy() { return busy; } };
}


import {
  loadHistory,
  saveHistory,
  createConversation
} from "./history.js";

import {
  getModel,
  setModel
} from "./settings.js";

import {
  checkConnection
} from "./api.js";

import {
  createChatController
} from "./chat.js";

const $ = id => document.getElementById(id);

const state = {
  chats:loadHistory(),
  current:null,
  model:getModel()
};

if (state.chats.length) {
  state.current = state.chats[0];
} else {
  createNewChat();
}

function createNewChat() {
  const chat = createConversation();

  state.chats.unshift(chat);
  state.current = chat;

  saveHistory(state.chats);
  render();
}

function renderHistory() {
  const root = $("history");
  root.innerHTML = "";

  state.chats.forEach(chat => {
    const button = document.createElement("button");

    button.textContent = chat.title;
    button.className =
      state.current?.id === chat.id ? "active" : "";

    button.onclick = () => {
      state.current = chat;
      render();
    };

    root.appendChild(button);
  });
}

function renderMessages() {
  const root = $("messages");
  root.innerHTML = "";

  const messages = state.current?.messages || [];

  $("welcome").style.display =
    messages.length ? "none" : "block";

  messages.forEach(message => {
    const row = document.createElement("div");
    row.className = "message";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent =
      message.role === "user" ? "TÚ" : "CB";

    const content = document.createElement("div");
    content.className = "message-content";

    // textContent evita interpretar respuestas como HTML.
    content.textContent = message.content;

    row.append(avatar,content);
    root.appendChild(row);
  });

  $("chat").scrollTop = $("chat").scrollHeight;
}

function render() {
  renderHistory();
  renderMessages();
  $("modelName").textContent = state.model;
}

const controller = createChatController(
  state,
  render
);

$("newChat").onclick = createNewChat;

$("send").onclick = async () => {
  const input = $("prompt");
  const text = input.value.trim();

  if (!text || controller.busy) return;

  input.value = "";
  await controller.send(text);
};

$("prompt").addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    $("send").click();
  }
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.onclick = () => {
    $("prompt").value = button.dataset.prompt;
    $("prompt").focus();
  };
});

$("settingsButton").onclick = () => {
  $("settings").classList.add("open");
  $("model").value = state.model;
};

$("closeSettings").onclick = () => {
  $("settings").classList.remove("open");
};

$("saveSettings").onclick = () => {
  try {
    setModel($("model").value);
    state.model = getModel();

    $("settings").classList.remove("open");
    render();
  } catch(error) {
    alert(error.message);
  }
};

async function updateConnection() {
  const result = await checkConnection();

  $("status").textContent =
    result.status === "offline"
      ? "● Servidor desconectado"
      : result.apiConfigured
        ? "● Servidor conectado"
        : "● API pendiente";
}

render();
updateConnection();

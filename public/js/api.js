
export async function checkConnection() {
  try {
    const response = await fetch("/api/health");

    if (!response.ok) {
      throw new Error("Servidor no disponible");
    }

    return await response.json();
  } catch {
    return {
      status:"offline",
      apiConfigured:false
    };
  }
}

export async function sendToAI(messages, model) {
  const response = await fetch("/api/chat", {
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      messages,
      model
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Error de conexión");
  }

  return data.reply;
}

// src/services/openaiService.js
export const sendMessageToOpenAI = async (message) => {
  try {
    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    return data.reply;
  } catch (error) {
    console.error(error);
    return "Lo siento, hubo un error al procesar tu mensaje.";
  }
};

// src/hooks/useChat.js
import { useState, useContext } from "react";
import { ChatContext } from "../context/ChatContext";
import { sendMessageToOpenAI } from "../services/openaiService";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  
  const sendMessage = async (text) => {
    if (!text) return;

    const userMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMessage]);

    const botReply = await sendMessageToOpenAI(text);
    const botMessage = { sender: "bot", text: botReply };
    setMessages((prev) => [...prev, botMessage]);
  };

  return { messages, sendMessage };
};

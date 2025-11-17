// src/context/ChatContext.js
import { createContext } from "react";

export const ChatContext = createContext({
  messages: [],
  sendMessage: async (msg) => {},
});

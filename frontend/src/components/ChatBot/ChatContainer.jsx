// src/components/ChatBot/ChatContainer.jsx
import React, { useState } from "react";
import MessageList from "./MessageList";
import InputArea from "./InputArea";
import "../../styles/chatStyles.css";
import { useChat } from "../../hooks/useChat";

const ChatContainer = () => {
  const { messages, sendMessage } = useChat();

  const handleSend = async (text) => {
    await sendMessage(text);
  };

  return (
    <div className="chat-container">
      <h2 className="chat-header">ChatBot</h2>
      <MessageList messages={messages} />
      <InputArea onSend={handleSend} />
    </div>
  );
};

export default ChatContainer;

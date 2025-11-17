// src/components/ChatBot/MessageBubble.jsx
import React from "react";

const MessageBubble = ({ sender, text }) => {
  const className = sender === "user" ? "bubble user" : "bubble bot";
  return <div className={className}>{text}</div>;
};

export default MessageBubble;

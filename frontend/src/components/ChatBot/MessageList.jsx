// src/components/ChatBot/MessageList.jsx
import React from "react";
import MessageBubble from "./MessageBubble";

const MessageList = ({ messages }) => {
  return (
    <div className="message-list">
      {messages.map((msg, idx) => (
        <MessageBubble key={idx} sender={msg.sender} text={msg.text} />
      ))}
    </div>
  );
};

export default MessageList;

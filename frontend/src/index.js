import React from "react";
import ReactDOM from "react-dom/client";
import ChatContainer from "./components/ChatBot/ChatContainer";
import "./styles/chatStyles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ChatContainer />
  </React.StrictMode>
);

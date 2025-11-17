// src/components/ChatBot/InputArea.jsx
import React, { useState } from "react";

const InputArea = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSend(text);
    setText("");
  };

  return (
    <form className="input-area" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tu mensaje..."
      />
      <button type="submit">Enviar</button>
    </form>
  );
};

export default InputArea;

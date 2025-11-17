import React from 'react';

const ChatHeader = () => {
  return (
    <div className="chat-header">
      <div className="chat-avatar">
        <div className="avatar-icon">🤖</div>
      </div>
      <div className="chat-info">
        <h3>Asistente Académico</h3>
        <span className="status">En línea</span>
      </div>
    </div>
  );
};

export default ChatHeader;
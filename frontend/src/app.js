// App.js
import React from 'react';
import { ChatProvider } from './context/ChatContext';
import ChatContainer from './components/ChatBot/ChatContainer';
import '../src/styles/chatStyles.css';

function App() {
  return (
    <ChatProvider>
      <div className="App">
        <ChatContainer />
      </div>
    </ChatProvider>
  );
}

export default App;
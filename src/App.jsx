import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import ChatMessageList from "./components/ChatMessageList";
import "./App.css";



function App() {
  const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className="chat-container">
      <ChatMessageList chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;

import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import './ChatMessageList.css';

function ChatMessageList({ chatMessages }) {
  const chatMessageListRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessageListRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="chat-message-list-container" ref={chatMessageListRef}>
      {chatMessages.map((chatMessage) => (
        <ChatMessage
          key={chatMessage.id}
          message={chatMessage.message}
          sender={chatMessage.sender}
        />
      ))}
    </div>
  );
}

export default ChatMessageList;
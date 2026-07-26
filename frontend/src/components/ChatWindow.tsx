import type { Message } from "../types/chat";
import ChatMessage from "./chatMessage";

interface Props {
  messages: Message[];
}

export default function ChatWindow({ messages }: Props) {
  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px",
      }}
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
}
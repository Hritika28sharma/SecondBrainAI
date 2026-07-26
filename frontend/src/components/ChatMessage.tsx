import type { Message } from "../types/chat";
interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "16px",
      }}
    >
      <div
        style={{
          background: isUser ? "#2563eb" : "#1e293b",
          color: "white",
          padding: "12px 16px",
          borderRadius: "12px",
          maxWidth: "70%",
          whiteSpace: "pre-wrap",
        }}
      >
        {message.content}
      </div>
    </div>
  );
}
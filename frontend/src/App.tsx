import { useState } from "react";
import type { Message } from "./types/chat";

import { sendMessage } from "./services/chatService";

import ChatInput from "./components/ChatInput";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hi Hritika 👋 I'm your SecondBrainAI. How can I help you today?",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await sendMessage({
        message: text,
      });

      const aiMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response.ai_response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "Something went wrong while contacting the AI.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "900px",
          height: "700px",
          background: "#111827",
          borderRadius: "16px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid #334155",
            color: "white",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          SecondBrainAI
        </div>

        <ChatWindow messages={messages} />

        <ChatInput onSend={handleSend} loading={loading} />
      </div>
    </div>
  );
}

export default App;
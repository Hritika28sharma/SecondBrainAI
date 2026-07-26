export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  success: boolean;
  user_message: string;
  ai_response: string;
}
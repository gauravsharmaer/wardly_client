export interface ChatMessage {
  role: "user" | "model";
  parts: [{ text: string }];
}

export interface Brief {
  cc: string;
  hpi: string;
  ros: string;
}

export interface ApiResponse {
  message: string;
  isComplete: boolean;
  brief: Brief | null;
}

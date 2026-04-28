import { motion } from "framer-motion";
import { Stethoscope } from "lucide-react";
import type { ChatMessage } from "../../types";

export function ChatBubble({ message, index }: { message: ChatMessage; index: number }) {
  const isAgent = message.role === "model";
  const text = message.parts[0]?.text ?? "";

  // Skip rendering the silent "hello" that bootstraps the conversation
  if (index === 0 && message.role === "user" && text.toLowerCase() === "hello") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex items-end gap-2.5 mb-4 ${isAgent ? "" : "flex-row-reverse"}`}
    >
      {isAgent && (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 shadow-sm">
          <Stethoscope className="h-3.5 w-3.5" />
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-lg backdrop-blur-md border ${
          isAgent
            ? "bg-white/10 text-white border-white/20 rounded-bl-none"
            : "bg-indigo-500/80 text-white border-indigo-400/30 rounded-br-none"
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}

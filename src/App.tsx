import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Send, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Components
import { AnimatedBackground } from "./components/ui/AnimatedBackground";
import { ChatBubble } from "./components/chat/ChatBubble";
import { TypingIndicator } from "./components/chat/TypingIndicator";
import { BriefView } from "./components/brief/BriefView";
import { OutboundCall } from "./components/call/OutboundCall";

// Types
import type { ChatMessage, Brief, ApiResponse } from "./types";

// ── API base URL ──────────────────────────────────────────────────────────────
const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3500";

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);

  // Call feature state
  const [phoneNumber, setPhoneNumber] = useState("");
  const [callStatus, setCallStatus] = useState<"idle" | "calling" | "ended">("idle");
  const [callError, setCallError] = useState<string | null>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = useCallback(async (userText: string, currentMessages: ChatMessage[]) => {
    const userMessage: ChatMessage = { role: "user", parts: [{ text: userText }] };
    const updatedMessages: ChatMessage[] = [...currentMessages, userMessage];

    setMessages(updatedMessages);
    setInputText("");
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.detail || errBody.error || `HTTP ${res.status}`);
      }
      const data: ApiResponse = await res.json();

      const agentMessage: ChatMessage = { role: "model", parts: [{ text: data.message }] };
      setMessages((prev) => [...prev, agentMessage]);

      if (data.isComplete && data.brief) {
        setBrief(data.brief);
        setIsComplete(true);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "model", parts: [{ text: (err instanceof Error ? err.message : null) ?? "Connection error." }] },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      sendMessage("hello", []);
    }
  }, [sendMessage]);

  const resetConversation = () => {
    setMessages([]);
    setInputText("");
    setIsLoading(false);
    setIsComplete(false);
    setBrief(null);
    setCallStatus("idle");
    setPhoneNumber("");
    sendMessage("hello", []);
  };

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || isLoading) return;
    sendMessage(text, messages);
  };

  const startCall = async () => {
    if (!phoneNumber || callStatus === "calling") return;
    setCallStatus("calling");
    setCallError(null);

    try {
      const res = await fetch(`${API_BASE}/start-call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientPhone: phoneNumber }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error ?? "Failed to start call.");
    } catch (err) {
      console.error("[startCall]", err);
      setCallStatus("idle");
      setCallError(err instanceof Error ? err.message : "Unknown error occurred");
      return;
    }

    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/latest-brief`);
        const data = await res.json();
        if (data.brief) {
          setBrief(data.brief);
          setIsComplete(true);
          setCallStatus("ended");
          if (pollingRef.current) clearInterval(pollingRef.current);
        }
      } catch (err) {
        console.error("[poll]", err);
      }
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-indigo-500/30">
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        {isComplete && brief ? (
          <BriefView key="brief" brief={brief} onReset={resetConversation} />
        ) : (
          <motion.div 
            key="chat"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl flex flex-col relative z-10"
          >
            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl flex flex-col h-[70vh] min-h-[500px] overflow-hidden">
              <CardHeader className="bg-white/5 border-b border-white/10 px-6 py-5 shrink-0 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-violet-500/10" />
                <div className="flex items-center gap-4 relative z-10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30">
                    <Stethoscope className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-white tracking-wide">Wardly</CardTitle>
                    <p className="text-indigo-200/80 text-sm mt-0.5 font-light">AI Clinical Intake</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-0 flex flex-col flex-1 relative">
                <ScrollArea className="flex-1 px-6 py-6">
                  {messages.map((msg, idx) => (
                    <ChatBubble key={idx} message={msg} index={idx} />
                  ))}
                  {isLoading && <TypingIndicator />}
                  <div ref={bottomRef} className="h-4" />
                </ScrollArea>

                <div className="px-6 py-5 bg-black/20 border-t border-white/10 backdrop-blur-md shrink-0">
                  <div className="flex gap-3">
                    <Input
                      ref={inputRef}
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Type your response…"
                      disabled={isLoading}
                      className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-indigo-500/50 shadow-inner"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={isLoading || !inputText.trim()}
                      className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white shadow-lg shadow-indigo-500/20 transition-all border border-indigo-400/20 px-6"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <OutboundCall 
              phoneNumber={phoneNumber} 
              setPhoneNumber={setPhoneNumber} 
              callStatus={callStatus} 
              callError={callError}
              onStartCall={startCall} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
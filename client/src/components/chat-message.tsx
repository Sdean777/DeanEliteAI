import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import React from "react";
let voiceEnabled = true;
export function setVoiceEnabled(enabled: boolean) {
  voiceEnabled = enabled;
}

function speakText(text: string) {
  if (!voiceEnabled) return;

  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) {
    console.warn("Text-to-speech not supported in this browser.");
    return;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error("Error speaking text:", err);
  }
}
interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  React.useEffect(() => {
    if (role !== "assistant") return;

    const text =
      typeof content === "string"
        ? content
        : Array.isArray(content)
      ? (content.map((c: any) => c?.text ?? "").join(" "))
        : "";

    if (!text.trim()) return;

    speakText(text);
  }, [role, content]);
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex w-full gap-3 p-4",
        isUser ? "justify-end" : "justify-start"
      )}
      data-testid={`message-${role}`}
    >
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
          <Bot className="h-5 w-5" />
        </div>
      )}

      <div
        className={cn(
          "relative max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-card text-card-foreground border border-border rounded-bl-none"
        )}
      >
        {content}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted border border-border text-muted-foreground">
          <User className="h-5 w-5" />
        </div>
      )}
    </motion.div>
  );
}

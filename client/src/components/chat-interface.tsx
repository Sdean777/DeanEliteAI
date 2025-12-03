import { useState, useEffect, useRef } from "react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { createConversation, getConversationMessages, sendChatMessage } from "@/lib/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import type { Message } from "@shared/schema";

interface ChatInterfaceProps {
  className?: string;
  isWidget?: boolean;
}

export function ChatInterface({ className, isWidget = false }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Voice toggle UI state
  const [voiceOn, setVoiceOn] = useState(
    typeof window !== "undefined"
      ? window.localStorage.getItem("voiceEnabled") !== "off"
      : true
  );

  // Toggle function updates localStorage + state
  function toggleVoice() {
    const newState = !voiceOn;
    setVoiceOn(newState);

    try {
      if (newState) {
        window.localStorage.setItem("voiceEnabled", "on");
      } else {
        window.localStorage.setItem("voiceEnabled", "off");
      }
    } catch (err) {
      console.error("Failed to save voice setting:", err);
    }
  }

  useEffect(() => {
    async function initConversation() {
      try {
        const conversation = await createConversation("Dean'z Elite AI Session");
        setConversationId(conversation.id);
        
        const initialMessages = await getConversationMessages(conversation.id);
        
        if (initialMessages.length === 0) {
          const welcomeResponse = await sendChatMessage(
            conversation.id,
            "__SYSTEM_WELCOME__"
          );
          setMessages([welcomeResponse.assistantMessage]);
        } else {
          setMessages(initialMessages);
        }
      } catch (error) {
        console.error("Failed to initialize conversation:", error);
      } finally {
        setIsInitializing(false);
      }
    }

    initConversation();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    if (!conversationId) return;

    setIsLoading(true);

    try {
      const response = await sendChatMessage(conversationId, content);
      setMessages((prev) => [...prev, response.userMessage, response.assistantMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isInitializing) {
    return (
      <div className={cn("flex items-center justify-center h-full", className)}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col h-full overflow-hidden bg-background", className)}>
      {!isWidget && (
        <header className="flex items-center justify-between border-b border-border p-4 bg-background/50 backdrop-blur-sm sticky top-0 z-10">

          {/* Left side: Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse shadow-[0_0_10px_var(--color-primary)]" />
            <h1 className="text-lg font-heading font-semibold tracking-wide">
              Dean’z Elite AI
            </h1>
          </div>

          {/* Right side: Voice Toggle */}
          <button
            onClick={toggleVoice}
            className="px-3 py-1 text-sm rounded-md border border-border bg-card hover:bg-accent transition"
          >
            {voiceOn ? "🎙️ Voice On" : "🔇 Voice Off"}
          </button>

        </header>
      )}
   

      <ScrollArea className="flex-1 p-4">
        <div className="flex flex-col gap-2 pb-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 p-4 text-muted-foreground animate-pulse">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-xs font-medium uppercase tracking-widest">Processing...</span>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}

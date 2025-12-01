import { useState, useEffect, useRef } from "react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { getAssistantReply } from "@/lib/mock-service";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  className?: string;
  isWidget?: boolean;
}

export function ChatInterface({ className, isWidget = false }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to Dean’z Elite AI. How can I assist you today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    const newMessages = [...messages, { role: "user", content } as Message];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const reply = await getAssistantReply(newMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("Failed to get reply", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col h-full overflow-hidden bg-background", className)}>
      {!isWidget && (
        <header className="flex items-center border-b border-border p-4 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse shadow-[0_0_10px_var(--color-primary)]" />
            <h1 className="text-lg font-heading font-semibold tracking-wide">
              Dean’z Elite AI
            </h1>
          </div>
        </header>
      )}

      <ScrollArea className="flex-1 p-4">
        <div className="flex flex-col gap-2 pb-4">
          {messages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} />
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

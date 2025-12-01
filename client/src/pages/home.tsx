import { ChatInterface } from "@/components/chat-interface";
import { ChatWidget } from "@/components/chat-widget";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8">
      {/* Main App Container */}
      <div className="w-full max-w-4xl h-[80vh] rounded-2xl border border-border bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        
        <ChatInterface className="flex-1 bg-transparent" />
        
      </div>

      {/* Widget Demo */}
      <ChatWidget />
      
      {/* Info Text */}
      <div className="fixed top-6 left-6 text-xs font-mono text-muted-foreground opacity-50 pointer-events-none">
        DEAN'Z ELITE AI // V1.0.0
      </div>
    </div>
  );
}

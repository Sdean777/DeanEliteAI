import { ChatInterface } from "@/components/chat-interface";
import { ChatWidget } from "@/components/chat-widget";
import { useLocation } from "wouter";

export default function Home() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1]);
  const isWidgetMode = searchParams.get('widget') === 'true';

  if (isWidgetMode) {
    return (
      <div className="h-screen w-full">
        <ChatInterface className="h-full" isWidget={true} />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl h-[80vh] rounded-2xl border border-border bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        <ChatInterface className="flex-1 bg-transparent" />
      </div>

      <ChatWidget />
      <div className="mt-6 text-center">
        <a
          href="/video"
          className="text-lg font-semibold text-green-400 underline hover:text-green-300"
        >
          🎬 Go to Dean’z Elite Video Creator
        </a>
      </div>
        <div className="fixed top-6 left-6 text-xs font-mono text-muted-foreground opacity-50 pointer-events-none">
            DEAN’Z ELITE AI – GLOBAL ACCESS ENABLED
        </div>
      <div className="fixed bottom-6 left-6 max-w-md p-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg text-xs text-muted-foreground">
        <p className="font-semibold mb-2 text-foreground">Embed on your website:</p>
        <code className="block p-2 bg-background/50 rounded text-primary font-mono break-all">
          {`<script src="${window.location.origin}/widget.js"></script>`}
        </code>
      </div>
    </div>
  );
}

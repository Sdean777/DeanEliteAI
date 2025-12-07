import React, { useEffect, useState } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { ChatWidget } from "@/components/chat-widget";
import { useLocation } from "wouter";

export default function Home() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const isWidgetMode = searchParams.get("widget") === "true";

  // Controls the transition from Apple-style lobby → cinematic entrance
  const [showCinema, setShowCinema] = useState(false);

  useEffect(() => {
    if (isWidgetMode) return;

    const timer = setTimeout(() => {
      setShowCinema(true);
    }, 2500); // 2.5 seconds of clean lobby, then fade into cinema

    return () => clearTimeout(timer);
  }, [isWidgetMode]);

  // 1️⃣ WIDGET MODE – used when embedding: ?widget=true
  if (isWidgetMode) {
    return (
      <div className="h-screen w-full">
        <ChatInterface className="h-full" isWidget={true} />
      </div>
    );
  }

  // 2️⃣ NORMAL MODE – Ray3 Lobby → Cinematic Entrance
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* CINEMATIC VIDEO LAYER */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          showCinema ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Replace src with your real intro clip path */}
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/assets/ray3-intro.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay so text remains readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80" />
      </div>

      {/* APPLE-STYLE LOBBY LAYER */}
      <div
        className={`relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 transition-opacity duration-1000 ${
          showCinema ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950/80 p-8 shadow-2xl backdrop-blur-xl">
          {/* Business logo */}
          <div className="flex justify-center mb-4">
            <img
              src="/assets/deanz-logo.png"
              alt="Dean'z Elite Enterprise Logo"
              className="h-16 w-16 rounded-full object-cover shadow-lg shadow-emerald-500/30"
            />
          </div>
          <h1 className="text-center text-3xl font-semibold tracking-tight">
            Dean’z Elite Enterprise
          </h1>
          <p className="mt-2 text-center text-zinc-300">
            Ray3 • AI Production Studio & Dream Machine
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="/video"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-center text-lg font-medium hover:border-emerald-400 hover:text-emerald-300"
            >
              🎥 Dean’z Elite Video Creator
            </a>

            <a
              href="/studio"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-center text-lg font-medium hover:border-emerald-400 hover:text-emerald-300"
            >
              🎬 Creator Studio
            </a>

            <a
              href="/ai"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-center text-lg font-medium hover:border-emerald-400 hover:text-emerald-300"
            >
              🧠 Dean’z Elite AI Assistant
            </a>

            <a
              href="/settings"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-center text-lg font-medium hover:border-emerald-400 hover:text-emerald-300"
            >
              ⚙️ Settings & Controls
            </a>
          </div>

          <div className="mt-6 text-center text-xs font-mono text-zinc-500">
            DEAN’Z ELITE AI • GLOBAL ACCESS ENABLED
          </div>

          {/* Embed script card */}
          <div className="mt-6 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4 text-xs text-zinc-300">
            <p className="mb-2 font-semibold text-zinc-200">
              Embed on your website:
            </p>
            <code className="block rounded bg-black/60 p-2 font-mono text-emerald-300 break-all">
              {`<script src="${window.location.origin}/widget.js"></script>`}
            </code>
          </div>
        </div>
      </div>

      {/* 3️⃣ CINEMATIC FOREGROUND CONTENT (when video is showing) */}
      {showCinema && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-semibold tracking-tight">
            Welcome to Ray3
          </h1>
          <p className="mt-3 max-w-xl text-sm text-zinc-200">
            Dean’z Elite Enterprise • AI-Powered Cinematic Experience
          </p>
        </div>
      )}

      {/* 4️⃣ FLOATING CHAT WIDGET (always available in normal mode) */}
      <div className="pointer-events-auto fixed bottom-6 right-6 z-30">
        <ChatWidget />
      </div>
    </div>
  );
}

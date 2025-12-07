import React from "react";

export default function AiAssistant() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Dean’z Elite AI Assistant
          </h1>
          <p className="text-xs text-zinc-400">
            Your central brain for chat, planning, and spiritual + business guidance.
          </p>
        </div>

        <a
          href="/"
          className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300 hover:border-emerald-400 hover:text-emerald-300"
        >
          ← Lobby
        </a>
      </header>

      {/* Main layout */}
      <main className="grid gap-6 md:grid-cols-[minmax(0,1.2fr),minmax(0,0.8fr)]">
        {/* LEFT: Chat area placeholder */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-zinc-200">
            1. Chat Console (Coming Soon)
          </h2>
          <p className="text-xs text-zinc-400">
            This will be your always-on chat window, powered by your custom AI brain.
            For now it’s a placeholder while we wire it to the backend.
          </p>
          <div className="h-64 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/40" />
        </section>

        {/* RIGHT: Roadmap / Status */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-zinc-200">
            2. What This Page Will Do
          </h2>
          <ul className="list-disc space-y-1 pl-4 text-xs text-zinc-400">
            <li>Connect to your OpenAI key and Dean’z Elite tools.</li>
            <li>Let you choose modes (studio coach, spiritual guide, planner).</li>
            <li>Save important chats and blueprints into your Dean’z Elite library.</li>
          </ul>

          <p className="mt-2 text-xs text-emerald-300">
            Right now we’re just locking in the layout. Backend power comes next.
          </p>
        </section>
      </main>
    </div>
  );
}
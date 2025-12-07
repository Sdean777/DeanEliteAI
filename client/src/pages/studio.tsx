import React, { useState } from "react";

type EngineId = "ray3" | "kling2" | "veo3" | "flux";

const ENGINES: { id: EngineId; label: string; tagline: string; notes: string }[] = [
  {
    id: "ray3",
    label: "Ray3 • Cinematic HDR",
    tagline: "Story-first, high-drama cinema.",
    notes: "Best for trailers, emotional scenes, and slow, powerful shots.",
  },
  {
    id: "kling2",
    label: "Kling 2 • Motion & Social",
    tagline: "Fast, smooth motion.",
    notes: "Perfect for TikToks, Reels, fast walkthroughs, and dynamic camera moves.",
  },
  {
    id: "veo3",
    label: "Veo 3 • Ultra Realism",
    tagline: "Hyper-real visual quality.",
    notes: "Use when you want faces, environments, and details to look almost real.",
  },
  {
    id: "flux",
    label: "Flux LoRA • Your Identity",
    tagline: "Your personal brand engine.",
    notes: "Uses your trained LoRA model to keep your face and branding consistent.",
  },
];

export default function Studio() {
  const [activeEngine, setActiveEngine] = useState<EngineId>("ray3");

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Dean’z Elite Studio
          </h1>
          <p className="text-sm text-zinc-400">
            Your control room for Ray3, Kling 2, Veo 3, and your Flux LoRA identity.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <a
            href="/"
            className="rounded-full border border-zinc-700 px-3 py-1 text-zinc-300 hover:border-emerald-400 hover:text-emerald-300"
          >
            ← Lobby
          </a>
          <a
            href="/video"
            className="rounded-full border border-zinc-700 px-3 py-1 text-zinc-300 hover:border-emerald-400 hover:text-emerald-300"
          >
            🎥 Go to Video Creator
          </a>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-[minmax(0,1.7fr),minmax(0,1.3fr)]">
        {/* LEFT: Engine board */}
        <section className="space-y-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
            <h2 className="text-sm font-semibold text-zinc-200 mb-3">
              Engine Board
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {ENGINES.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setActiveEngine(e.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                    activeEngine === e.id
                      ? "border-emerald-400 bg-emerald-500/10 text-emerald-200"
                      : "border-zinc-700 bg-zinc-900/60 text-zinc-200 hover:border-emerald-300/70"
                  }`}
                >
                  <div className="font-medium">{e.label}</div>
                  <div className="text-xs text-zinc-400 mt-1">{e.tagline}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 text-sm text-zinc-200">
            <h2 className="text-sm font-semibold text-zinc-200 mb-2">
              How to Use This Studio
            </h2>
            <ol className="list-decimal list-inside space-y-1 text-xs text-zinc-300">
              <li>Use the Video Creator to send jobs to your selected engine.</li>
              <li>
                In the next phase, this Studio page will show live job status and recent
                renders for each engine.
              </li>
              <li>
                Flux LoRA will power your “Sherwin identity” shots so your face and brand
                stay consistent across content.
              </li>
            </ol>
          </div>
        </section>

        {/* RIGHT: Active engine details + Coming soon */}
        <section className="space-y-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 text-sm">
            <h2 className="text-sm font-semibold text-zinc-200 mb-2">
              Active Engine Details
            </h2>

            {ENGINES.map((e) =>
              e.id === activeEngine ? (
                <div key={e.id} className="space-y-2">
                  <p className="text-emerald-300 text-xs uppercase tracking-wide">
                    {e.label}
                  </p>
                  <p className="text-zinc-200 text-sm">{e.tagline}</p>
                  <p className="text-zinc-400 text-xs">{e.notes}</p>
                </div>
              ) : null
            )}
          </div>

          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/50 p-4 text-xs text-zinc-400 space-y-2">
            <h3 className="text-sm font-semibold text-zinc-200">
              Recent Renders (Coming Soon)
            </h3>
            <p>
              This panel will soon show your latest videos for{" "}
              <span className="text-emerald-300">Ray3</span>,{" "}
              <span className="text-emerald-300">Kling 2</span>,{" "}
              <span className="text-emerald-300">Veo 3</span>, and{" "}
              <span className="text-emerald-300">Flux LoRA</span>.
            </p>
            <p>
              Once the backend pipeline is connected, every job you queue in the Video
              Creator will appear here with thumbnails, download links, and reuseable
              prompts.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
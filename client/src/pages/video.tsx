import React, { useState } from "react";

type EngineId = "ray3" | "kling2" | "veo3" | "flux";
type Mode = "text" | "image";

const ENGINES: { id: EngineId; label: string; description: string }[] = [
  {
    id: "ray3",
    label: "Ray3 • Cinematic HDR",
    description: "High-drama cinematic storytelling with deep contrast and mood.",
  },
  {
    id: "kling2",
    label: "Kling 2 • Motion & Social",
    description: "Fast, dynamic motion for social content and smooth character movement.",
  },
  {
    id: "veo3",
    label: "Veo 3 • Ultra Realism",
    description: "Google-level realism for lifelike environments and faces.",
  },
  {
    id: "flux",
    label: "Flux LoRA • Your Identity",
    description: "Uses your trained LoRA model to keep your face and brand consistent.",
  },
];

export default function VideoCreator() {
  const [engine, setEngine] = useState<EngineId>("ray3");
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(8);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleQueueJob() {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      alert("Please describe your scene before queuing a video job.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 👉 In Phase B: this endpoint will talk to Ray3 / Kling / Veo / Flux
      const response = await fetch("/api/video-job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          engine,
          mode,
          prompt: trimmedPrompt,
          duration,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      console.log("Queued job:", { engine, mode, prompt: trimmedPrompt, duration });

      alert(
        "✅ Video job sent to your AI studio.\n\n" +
          "In the next phase, this will render with Ray3 / Kling 2 / Veo 3 / Flux LoRA " +
          "and appear in your Studio ‘Recent Renders’ panel."
      );

      // Optional: clear the prompt so you're ready for the next idea
      setPrompt("");
    } catch (err) {
      console.error("Error queuing video job:", err);
      alert(
        "⚠️ Something went wrong sending the job to the backend.\n\n" +
          "The configuration is still logged in the console so you don't lose your idea."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      {/* Top bar */}
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Dean’z Elite Video Creator
          </h1>
          <p className="text-xs text-zinc-400">
            Design cinematic shots, pick your engine, and queue jobs to your AI production studio.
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
            href="/studio"
            className="rounded-full border border-zinc-700 px-3 py-1 text-zinc-300 hover:border-emerald-400 hover:text-emerald-300"
          >
            🎛 Go to Studio
          </a>
        </div>
      </header>

      {/* Main layout */}
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* LEFT: Engine + prompt */}
        <section className="space-y-6">
          {/* Engine selector */}
          <div>
            <h2 className="mb-2 text-sm font-semibold text-zinc-200">
              1. Choose Engine
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {ENGINES.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEngine(e.id)}
                  className={
                    "rounded-2xl border px-4 py-3 text-left text-sm transition " +
                    (engine === e.id
                      ? "border-emerald-400 bg-emerald-500/10 text-emerald-200 shadow-lg shadow-emerald-500/20"
                      : "border-zinc-700 bg-zinc-900/70 text-zinc-200 hover:border-emerald-400/70 hover:text-emerald-200")
                  }
                >
                  <div className="font-semibold">{e.label}</div>
                  <p className="mt-1 text-xs text-zinc-400">{e.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Mode + prompt */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-300">
              <span>2. Describe Your Scene</span>
              <div className="inline-flex overflow-hidden rounded-full border border-zinc-700 bg-zinc-900/70 text-xs">
                <button
                  type="button"
                  onClick={() => setMode("text")}
                  className={
                    "px-3 py-1 " +
                    (mode === "text"
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "text-zinc-300")
                  }
                >
                  Text → Video
                </button>
                <button
                  type="button"
                  onClick={() => setMode("image")}
                  className={
                    "px-3 py-1 " +
                    (mode === "image"
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "text-zinc-300")
                  }
                >
                  Image → Video
                </button>
              </div>
            </div>

            <textarea
              className="min-h-[120px] w-full rounded-2xl border border-zinc-700 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 outline-none ring-0 placeholder:text-zinc-500 focus:border-emerald-400"
              placeholder={
                mode === "text"
                  ? "Example: A slow-motion cinematic shot of Sherwin walking away from a private jet at sunset, luxury black and gold color grading, soft lens flares, 24fps film look…"
                  : "Describe the movement, mood, and camera work you want applied to your image…"
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          {/* Duration + action */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 text-xs text-zinc-300">
              Duration (seconds)
              <select
                className="rounded-full border border-zinc-700 bg-zinc-950/80 px-3 py-1 text-xs text-zinc-100"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
              >
                <option value={4}>4s (fast beat)</option>
                <option value={6}>6s (natural rhythm)</option>
                <option value={8}>8s (cinematic sweet spot)</option>
                <option value={12}>12s (extended shot)</option>
              </select>
            </label>

            <button
              type="button"
              onClick={handleQueueJob}
              disabled={isSubmitting}
              className={
                "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition " +
                (isSubmitting
                  ? "cursor-wait bg-zinc-700 text-zinc-300"
                  : "bg-emerald-500 text-black hover:bg-emerald-400")
              }
            >
              {isSubmitting ? "Queuing…" : "🎬 Queue Video Job"}
            </button>
          </div>
        </section>

        {/* RIGHT: Current selection / help text */}
        <section className="space-y-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4 text-xs text-zinc-300">
            <h2 className="mb-2 text-sm font-semibold text-zinc-100">
              Current Selection
            </h2>
            <p>
              <span className="text-zinc-400">Engine:</span>{" "}
              <span className="text-emerald-300">{engine}</span>
            </p>
            <p>
              <span className="text-zinc-400">Mode:</span>{" "}
              <span className="text-emerald-300">{mode}</span>
            </p>
            <p>
              <span className="text-zinc-400">Duration:</span>{" "}
              <span className="text-emerald-300">{duration}s</span>
            </p>
            <p className="mt-3 text-[11px] text-zinc-400">
              In the next phase, pressing{" "}
              <span className="text-emerald-300">“Queue Video Job”</span> will
              send this configuration to your backend and out to Ray3, Kling 2,
              Veo 3, or your Flux LoRA identity for real rendering.
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/60 p-4 text-[11px] text-zinc-400">
            <h3 className="mb-1 text-xs font-semibold text-zinc-100">
              Coming Next: Recent Renders Panel
            </h3>
            <p>
              This panel will soon show your latest videos with thumbnails,
              download links, and reusable prompts — so every great idea becomes
              part of your permanent Dean’z Elite library.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
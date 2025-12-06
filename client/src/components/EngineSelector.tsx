import React from "react";
import { useEngine, VideoEngine } from "../context/EngineContext";

const OPTIONS: {
  value: VideoEngine;
  label: string;
  description: string;
  emoji: string;
}[] = [
  {
    value: "ray3",
    label: "Ray3 (Cinematic)",
    description: "16-bit HDR, storytelling engine from Luma",
    emoji: "🎬",
  },
  {
    value: "kling",
    label: "Kling 2 (Fast Motion)",
    description: "Fast drafts, smooth motion, social videos",
    emoji: "⚡",
  },
  {
    value: "veo",
    label: "Veo 3 (Ultra Real)",
    description: "Google’s high-detail video engine",
    emoji: "🎥",
  },
  {
    value: "flux",
    label: "Flux LoRA (Portraits)",
    description: "Your sherwinFlux identity images",
    emoji: "🖼️",
  },
];

export default function EngineSelector() {
  const { engine, setEngine } = useEngine();

  return (
    <div
      style={{
        border: "1px solid #333",
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        background: "#111",
      }}
    >
      <div style={{ marginBottom: 12, fontWeight: 600, fontSize: 16 }}>
        Select Video Engine
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 10,
        }}
      >
        {OPTIONS.map((opt) => {
          const isActive = engine === opt.value;

          return (
            <button
              key={opt.value}
              onClick={() => setEngine(opt.value)}
              style={{
                cursor: "pointer",
                padding: "10px 14px",
                borderRadius: 10,
                border: isActive ? "2px solid #4ade80" : "1px solid #444",
                background: isActive ? "#022c22" : "#1b1b1b",
                textAlign: "left",
                color: "white",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                {opt.emoji} {opt.label}
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {opt.description}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
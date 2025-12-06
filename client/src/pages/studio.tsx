import React, { useState } from "react";
import EngineSelector from "../components/EngineSelector";
import { useEngine } from "../context/EngineContext";

type JobMode = "text" | "image";

const cardStyle: React.CSSProperties = {
  border: "1px solid #333",
  borderRadius: 12,
  padding: 20,
  marginTop: 24,
  background: "#0b0b0f",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: 0.5,
  marginBottom: 6,
  opacity: 0.8,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  borderRadius: 8,
  border: "1px solid #333",
  background: "#050509",
  color: "#f9fafb",
  padding: "10px 12px",
  fontSize: 14,
};

const Studio: React.FC = () => {
  const { engine } = useEngine();

  const [mode, setMode] = useState<JobMode>("text");
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [duration, setDuration] = useState<string>("8");
  const [status, setStatus] = useState<string | null>(null);

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();

    if (!prompt.trim()) {
      setStatus("Please enter a prompt before generating.");
      return;
    }

    // 🚧 PHASE B will replace this with real API calls (Ray3 / Kling / Veo / Flux).
    setStatus(
      `Ready to call ${engine.toUpperCase()} with a ${
        mode === "text" ? "text-to-video" : "image-to-video"
      } job (duration: ${duration}s). Backend wiring comes next.`
    );
  }

  return (
    <div
      style={{
        padding: "1.5rem",
        maxWidth: 960,
        margin: "0 auto",
        color: "#e5e7eb",
      }}
    >
      {/* Engine selector bar */}
      <EngineSelector />

      {/* Header */}
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
        Dean’z Elite Studio
      </h1>
      <p style={{ fontSize: 14, opacity: 0.8, marginBottom: 16 }}>
        Design cinematic shots, pick your engine, and we’ll send the job to
        Ray3, Kling, Veo, or your Flux LoRA in the next phase.
      </p>

      {/* Active engine info */}
      <div
        style={{
          fontSize: 13,
          marginBottom: 8,
          opacity: 0.9,
        }}
      >
        Active engine:{" "}
        <span style={{ fontWeight: 600, color: "#4ade80" }}>{engine}</span>
      </div>

      {/* Video job form card */}
      <div style={cardStyle}>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
          Create a New Video Job
        </h2>

        <form onSubmit={handleGenerate}>
          {/* Mode toggle */}
          <div style={{ marginBottom: 16 }}>
            <span style={labelStyle}>Mode</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={() => setMode("text")}
                style={{
                  flex: 1,
                  padding: "8px 10px",
                  borderRadius: 999,
                  border:
                    mode === "text" ? "2px solid #4ade80" : "1px solid #333",
                  background:
                    mode === "text" ? "#022c22" : "rgba(15,23,42,0.8)",
                  color: "#f9fafb",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                📝 Text → Video
              </button>

              <button
                type="button"
                onClick={() => setMode("image")}
                style={{
                  flex: 1,
                  padding: "8px 10px",
                  borderRadius: 999,
                  border:
                    mode === "image" ? "2px solid #4ade80" : "1px solid #333",
                  background:
                    mode === "image" ? "#022c22" : "rgba(15,23,42,0.8)",
                  color: "#f9fafb",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                🖼️ Image → Video
              </button>
            </div>
          </div>

          {/* Prompt */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Prompt</label>
            <textarea
              style={{ ...inputStyle, minHeight: 90, resize: "vertical" }}
              placeholder="Describe the scene, camera movement, emotion, lighting, etc."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          {/* Image URL – only for image mode */}
          {mode === "image" && (
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Image URL (for image-to-video)</label>
              <input
                type="text"
                style={inputStyle}
                placeholder="https://your-reference-image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>
                Later we can upgrade this to a real file upload that sends the
                image to Fal.ai or Luma.
              </div>
            </div>
          )}

          {/* Duration */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Duration (seconds)</label>
            <select
              style={inputStyle}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="2">2s (very fast preview)</option>
              <option value="4">4s</option>
              <option value="8">8s (cinematic sweet spot)</option>
              <option value="12">12s</option>
            </select>
          </div>

          {/* Generate button */}
          <button
            type="submit"
            style={{
              marginTop: 4,
              padding: "10px 18px",
              borderRadius: 999,
              border: "none",
              background:
                "linear-gradient(135deg, #22c55e, #16a34a, #22c55e)",
              color: "#020617",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            🎬 Queue Video Job
          </button>
        </form>

        {/* Status / mock output */}
        {status && (
          <div
            style={{
              marginTop: 16,
              fontSize: 13,
              padding: 10,
              borderRadius: 8,
              background: "#020617",
              border: "1px solid #1f2937",
            }}
          >
            {status}
          </div>
        )}
      </div>

      {/* Future: recent jobs list */}
      <div style={{ marginTop: 24, fontSize: 12, opacity: 0.7 }}>
        Coming next: a “Recent Renders” panel where you can preview, download,
        and reuse prompts for Ray3, Kling 2.1, Veo 3, and Flux LoRA jobs.
      </div>
    </div>
  );
};

export default Studio;
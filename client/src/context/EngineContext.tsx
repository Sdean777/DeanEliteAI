import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

// All available engines in your stack
export type VideoEngine = "ray3" | "kling" | "veo" | "flux";

interface EngineContextValue {
  engine: VideoEngine;
  setEngine: (engine: VideoEngine) => void;
}

// Create the context
const EngineContext = createContext<EngineContextValue | undefined>(undefined);

// Provider that wraps the app
export function EngineProvider({ children }: { children: ReactNode }) {
  // Default engine = Ray3 (cinematic)
  const [engine, setEngine] = useState<VideoEngine>("ray3");

  return (
    <EngineContext.Provider value={{ engine, setEngine }}>
      {children}
    </EngineContext.Provider>
  );
}

// Hook to use anywhere in the app
export function useEngine() {
  const ctx = useContext(EngineContext);
  if (!ctx) {
    throw new Error("useEngine must be used inside <EngineProvider>");
  }
  return ctx;
}
"use client";

import type { SceneMode } from "@/components/playground/SceneContent";

export default function OverlayHeader({ mode }: { mode: SceneMode }) {
  const dark = mode === "Background";

  return (
    <div style={{ position: "absolute", top: 24, left: 28, maxWidth: 320 }}>
      <div
        style={{
          fontFamily: "var(--font-ibm-mono), monospace",
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: dark ? "#2a2a2a" : "var(--color-accent-dim, #9a8e78)",
          marginBottom: 6,
        }}
      >
        FISH SCENE
      </div>
    </div>
  );
}

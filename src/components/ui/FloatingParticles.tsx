"use client";

import { useEffect, useState } from "react";

type Particle = {
  id: number;
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  opacity: number;
  type: "dot" | "ring" | "droplet";
};

function seeded(seed: number, min: number, max: number) {
  // Simple deterministic pseudo-random based on index — avoids hydration mismatch
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return min + ((x - Math.floor(x)) * (max - min));
}

const PARTICLES: Particle[] = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left:    `${seeded(i * 1,  2, 98).toFixed(1)}%`,
  top:     `${seeded(i * 2, 10, 90).toFixed(1)}%`,
  size:    seeded(i * 3, 4, 10),
  dur:     `${seeded(i * 4, 6, 14).toFixed(1)}s`,
  delay:   `${seeded(i * 5, 0, 10).toFixed(1)}s`,
  drift:   `${(seeded(i * 6, -24, 24)).toFixed(0)}px`,
  opacity: seeded(i * 7, 0.08, 0.22),
  type:    i % 3 === 0 ? "ring" : i % 3 === 1 ? "droplet" : "dot",
}));

export function FloatingParticles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p) => {
        const base: React.CSSProperties = {
          left: p.left,
          top: p.top,
          width: p.size,
          height: p.type === "droplet" ? p.size * 1.4 : p.size,
          opacity: p.opacity,
          ["--dur" as string]: p.dur,
          ["--delay" as string]: p.delay,
          ["--drift" as string]: p.drift,
        };

        if (p.type === "ring") {
          return (
            <span
              key={p.id}
              className="particle"
              style={{
                ...base,
                background: "transparent",
                border: `1.5px solid #c18a43`,
                borderRadius: "999px",
              }}
            />
          );
        }
        if (p.type === "droplet") {
          return (
            <span
              key={p.id}
              className="particle"
              style={{
                ...base,
                background: "radial-gradient(circle at 40% 35%, #f0ddb8, #c18a43)",
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              }}
            />
          );
        }
        // dot
        return (
          <span
            key={p.id}
            className="particle"
            style={{
              ...base,
              background: "radial-gradient(circle, #c18a43 0%, transparent 70%)",
              boxShadow: `0 0 ${p.size * 1.5}px rgba(193,138,67,0.4)`,
            }}
          />
        );
      })}
    </div>
  );
}

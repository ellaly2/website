import { useState } from "react";
import { colors } from "../constants";
import { artworks } from "../data";
import { RevealBox } from "./shared";

export default function ArtSection() {
  const [hovered, setHovered] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="art" style={{ padding: "8rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <RevealBox>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.periwinkle, marginBottom: "0.8rem" }}>Creative Work</p>
        <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: colors.moonGlow, marginBottom: "0.8rem" }}>Art & Illustration</h2>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "1rem", color: colors.textSecondary, maxWidth: "520px", lineHeight: 1.7, marginBottom: "3.5rem" }}>
          I create the art for my own games, applying artistic creativity across character design, concept art, and world-building
        </p>
      </RevealBox>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "0.75rem",
      }}>
        {artworks.map((art, i) => (
          <RevealBox key={i} delay={Math.min(i * 0.03, 0.4)}>
            <div
              onClick={() => setLightbox(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "relative",
                width: "100%",
                paddingBottom: "100%", 
                borderRadius: "4px",
                overflow: "hidden",
                cursor: "pointer",
                border: `1px solid ${hovered === i ? "rgba(139,159,232,0.4)" : "rgba(139,159,232,0.1)"}`,
                transition: "all 0.3s ease",
                boxShadow: hovered === i ? `0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(139,159,232,0.1)` : "none",
              }}
            >
              <img
                src={art.src}
                alt=""
                style={{
                  position: "absolute", inset: 0,
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                  transform: hovered === i ? "scale(1.06)" : "scale(1)",
                }}
              />
              {/* Hover overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(10,13,26,0.35)",
                opacity: hovered === i ? 1 : 0,
                transition: "opacity 0.3s",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase",
                  color: colors.periwinkleLight,
                  padding: "6px 14px",
                  border: "1px solid rgba(180,197,245,0.4)",
                  borderRadius: "2px",
                }}>View</span>
              </div>
            </div>
          </RevealBox>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 999,
            background: "rgba(5,7,15,0.92)",
            backdropFilter: "blur(12px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "2rem",
            animation: "fadeIn 0.2s ease",
          }}
        >
          {/* Prev / Next */}
          <button
            onClick={e => { e.stopPropagation(); setLightbox(l => (l - 1 + artworks.length) % artworks.length); }}
            style={{
              position: "absolute", left: "1.5rem",
              background: "none", border: "1px solid rgba(139,159,232,0.3)",
              color: colors.periwinkleLight, fontSize: "1.2rem",
              width: "44px", height: "44px", borderRadius: "50%", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = colors.periwinkle}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(139,159,232,0.3)"}
          >‹</button>

          <img
            src={artworks[lightbox].src}
            alt=""
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: "min(90vw, 900px)",
              maxHeight: "85vh",
              objectFit: "contain",
              borderRadius: "4px",
              border: "1px solid rgba(139,159,232,0.15)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
            }}
          />

          <button
            onClick={e => { e.stopPropagation(); setLightbox(l => (l + 1) % artworks.length); }}
            style={{
              position: "absolute", right: "1.5rem",
              background: "none", border: "1px solid rgba(139,159,232,0.3)",
              color: colors.periwinkleLight, fontSize: "1.2rem",
              width: "44px", height: "44px", borderRadius: "50%", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = colors.periwinkle}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(139,159,232,0.3)"}
          >›</button>

          {/* Close hint */}
          <div style={{
            position: "absolute", top: "1.5rem", right: "1.5rem",
            fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem",
            letterSpacing: "0.15em", color: colors.textMuted,
            textTransform: "uppercase",
          }}>
            click anywhere to close
          </div>

          {/* Counter */}
          <div style={{
            position: "absolute", bottom: "1.5rem",
            fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem",
            letterSpacing: "0.15em", color: colors.textMuted,
          }}>
            {lightbox + 1} / {artworks.length}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </section>
  );
}
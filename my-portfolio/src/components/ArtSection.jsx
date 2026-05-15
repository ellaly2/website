import { useState } from "react";
import { colors } from "../constants";
import { artworks } from "../data";
import { RevealBox } from "./shared";

export default function ArtSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="art" style={{ padding: "8rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <RevealBox>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.periwinkle, marginBottom: "0.8rem" }}>Creative Side</p>
        <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: colors.moonGlow, marginBottom: "0.8rem" }}>Art Gallery</h2>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "1rem", color: colors.textSecondary, maxWidth: "520px", lineHeight: 1.7, marginBottom: "3.5rem" }}>
          Beyond code, I draw. These are original illustrations — cosmic mythology, character designs, and digital paintings. Commissions open.
        </p>
      </RevealBox>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
        {artworks.map((art, i) => (
          <RevealBox key={art.title} delay={i * 0.07}>
            <div
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "relative", borderRadius: "4px", overflow: "hidden",
                aspectRatio: i % 3 === 0 ? "3/4" : "4/3",
                cursor: "pointer", border: "1px solid rgba(139,159,232,0.1)",
                transition: "all 0.4s ease",
                transform: hovered === i ? "scale(1.02)" : "scale(1)",
              }}
            >
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${art.color}88 0%, ${colors.nightMid} 100%)` }} />

              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.2 }} viewBox="0 0 300 300">
                <circle cx="150" cy="150" r="80" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="8 6" />
                <circle cx="150" cy="150" r="50" fill="none" stroke="white" strokeWidth="0.5" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
                  <line key={a}
                    x1={150 + Math.cos(a * Math.PI / 180) * 50} y1={150 + Math.sin(a * Math.PI / 180) * 50}
                    x2={150 + Math.cos(a * Math.PI / 180) * 90} y2={150 + Math.sin(a * Math.PI / 180) * 90}
                    stroke="white" strokeWidth="0.5"
                  />
                ))}
                <circle cx="150" cy="150" r="4" fill="white" opacity="0.4" />
              </svg>

              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(10,13,26,0.95) 0%, transparent 60%)",
                opacity: hovered === i ? 1 : 0.6, transition: "opacity 0.4s",
              }} />

              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.2rem" }}>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "0.95rem", color: colors.moonGlow, margin: 0, letterSpacing: "0.05em" }}>{art.title}</h3>
                <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem", color: colors.textMuted, margin: "0.2rem 0 0", letterSpacing: "0.1em" }}>{art.medium}</p>
              </div>

              <div style={{
                position: "absolute", top: "1rem", right: "1rem",
                opacity: hovered === i ? 1 : 0, transition: "opacity 0.3s",
                fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: colors.periwinkleLight, padding: "4px 10px",
                border: "1px solid rgba(180,197,245,0.3)", borderRadius: "2px",
              }}>View Full</div>
            </div>
          </RevealBox>
        ))}
      </div>

      <RevealBox delay={0.3}>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontStyle: "italic", color: colors.textSecondary, marginBottom: "1.2rem" }}>
            Interested in a commission or print?
          </p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0.8rem 2rem", background: "transparent", color: colors.periwinkleLight,
              border: "1px solid rgba(139,159,232,0.35)", borderRadius: "2px", cursor: "pointer", transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.target.style.borderColor = colors.periwinkle; e.target.style.color = colors.moonGlow; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(139,159,232,0.35)"; e.target.style.color = colors.periwinkleLight; }}
          >
            Let's Collaborate →
          </button>
        </div>
      </RevealBox>
    </section>
  );
}

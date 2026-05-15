import { useState, useEffect } from "react";
import { colors } from "../constants";
import { skills } from "../data";
import { TypewriterText } from "./shared";

export default function HeroSection({ setActive }) {
  const [heroReady, setHeroReady] = useState(false);
  useEffect(() => { setTimeout(() => setHeroReady(true), 300); }, []);

  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      position: "relative", textAlign: "center", padding: "0 2rem",
    }}>
      {/* Moon */}
      <div style={{
        position: "absolute", top: "10%", right: "12%",
        width: "120px", height: "120px", borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #F0F4FF, #C8D4FF)",
        boxShadow: "0 0 60px rgba(200,212,255,0.3), 0 0 120px rgba(139,159,232,0.15)",
        opacity: heroReady ? 1 : 0,
        transition: "opacity 2s ease",
        animation: "moonFloat 8s ease-in-out infinite",
      }} />

      {/* Constellation */}
      <svg style={{ position: "absolute", top: "15%", left: "8%", opacity: 0.25 }} width="200" height="150">
        {[[10,10,60,40],[60,40,120,20],[120,20,160,70],[60,40,80,100]].map(([x1,y1,x2,y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.periwinkle} strokeWidth="1" strokeDasharray="4 3" />
        ))}
        {[[10,10],[60,40],[120,20],[160,70],[80,100]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill={colors.periwinkleLight} />
        ))}
      </svg>

      {/* Main content */}
      <div style={{
        opacity: heroReady ? 1 : 0,
        transform: heroReady ? "translateY(0)" : "translateY(30px)",
        transition: "all 1s ease 0.4s",
        maxWidth: "680px", margin: "0 auto", width: "100%",
      }}>
        <p style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: "0.8rem", letterSpacing: "0.35em", textTransform: "uppercase",
          color: colors.periwinkle, marginBottom: "1.2rem",
        }}>
          Game Dev · Robotics · Creative Technologist
        </p>

        <h1 style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          color: colors.moonGlow, lineHeight: 1.1, marginBottom: "0.5rem",
          textShadow: "0 0 80px rgba(139,159,232,0.4)",
        }}>
          Ella Ly
        </h1>

        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
          color: colors.periwinkleLight,
          marginBottom: "2rem", fontStyle: "italic", letterSpacing: "0.05em",
          minHeight: "2.5rem",
        }}>
          <TypewriterText text="Building worlds, bots, and beautiful things." trigger={heroReady} speed={50} />
        </div>

        <p style={{
          fontFamily: "'Raleway', sans-serif",
          color: colors.textSecondary, fontSize: "1rem",
          maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.7,
        }}>
          I craft interactive experiences at the intersection of code and creativity —
          from game engines to robotic arms to ink on screen.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => { setActive("Projects"); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.82rem", letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0.85rem 2.2rem",
              background: colors.periwinkle, color: colors.night,
              border: "none", borderRadius: "2px", cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.target.style.background = colors.periwinkleLight; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = colors.periwinkle; e.target.style.transform = "translateY(0)"; }}
          >
            View My Work
          </button>
          <button
            onClick={() => { setActive("Contact"); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.82rem", letterSpacing: "0.18em", textTransform: "uppercase",
              padding: "0.85rem 2.2rem", background: "transparent",
              color: colors.periwinkleLight,
              border: "1px solid rgba(139,159,232,0.4)",
              borderRadius: "2px", cursor: "pointer", transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.target.style.borderColor = colors.periwinkle; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(139,159,232,0.4)"; e.target.style.transform = "translateY(0)"; }}
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2.5rem",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
        opacity: heroReady ? 0.6 : 0, transition: "opacity 1s ease 2s",
      }}>
        <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: colors.textMuted, textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "1px", height: "40px", background: `linear-gradient(to bottom, ${colors.textMuted}, transparent)`, animation: "scrollPulse 2s ease-in-out infinite" }} />
      </div>

      {/* Skills strip */}
      <div style={{
        position: "absolute", bottom: "5rem", left: 0, right: 0,
        display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap",
        opacity: heroReady ? 0.5 : 0, transition: "opacity 1.5s ease 1.2s",
      }}>
        {skills.map(s => (
          <div key={s.name} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.3rem", marginBottom: "0.2rem" }}>{s.icon}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: colors.textMuted }}>{s.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

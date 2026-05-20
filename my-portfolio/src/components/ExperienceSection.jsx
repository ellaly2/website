import { useState } from "react";
import { colors } from "../constants";
import { experience } from "../data";
import { RevealBox } from "./shared";

export default function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <section id="experience" style={{ padding: "8rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
      <RevealBox>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.periwinkle, marginBottom: "0.8rem" }}>My Journey</p>
        <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: colors.moonGlow, marginBottom: "0.8rem" }}>Experience</h2>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "1rem", color: colors.textSecondary, maxWidth: "480px", lineHeight: 1.7, marginBottom: "4rem" }}>
          Roles that have shaped how I think about building things.
        </p>
      </RevealBox>

      <div style={{ position: "relative" }}>
        <div style={{
          position: "absolute", left: "24px", top: "8px", bottom: "8px", width: "1px",
          background: `linear-gradient(to bottom, transparent, ${colors.periwinkle}60, transparent)`,
        }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {experience.map((exp, i) => (
            <RevealBox key={exp.company} delay={i * 0.1}>
              <div
                onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                style={{ display: "flex", gap: "2rem", cursor: "pointer", alignItems: "flex-start" }}
              >
                {/* Timeline dot */}
                <div style={{ width: "48px", flexShrink: 0, display: "flex", justifyContent: "center", paddingTop: "4px" }}>
                  <div style={{
                    width: "18px", height: "18px", borderRadius: "50%",
                    background: activeIdx === i ? colors.periwinkle : colors.nightMid,
                    border: `2px solid ${activeIdx === i ? colors.periwinkleLight : colors.textMuted}`,
                    transition: "all 0.3s ease",
                    boxShadow: activeIdx === i ? `0 0 16px ${colors.periwinkle}60` : "none",
                  }} />
                </div>

                <div style={{
                  flex: 1, padding: "1.5rem",
                  background: activeIdx === i ? "rgba(20,25,48,0.9)" : "rgba(14,18,38,0.5)",
                  border: `1px solid ${activeIdx === i ? colors.periwinkle + "40" : "rgba(139,159,232,0.1)"}`,
                  borderRadius: "4px", transition: "all 0.4s ease",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem" }}>
                        <span style={{ fontSize: "1.2rem" }}>{exp.icon}</span>
                        <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "1rem", color: colors.moonGlow, margin: 0, letterSpacing: "0.05em" }}>{exp.role}</h3>
                      </div>
                      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.82rem", color: colors.periwinkle, margin: 0 }}>{exp.company} · {exp.location}</p>
                    </div>
                    <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em", color: colors.textMuted, whiteSpace: "nowrap" }}>{exp.period}</span>
                  </div>

                  <div style={{ overflow: "hidden", maxHeight: activeIdx === i ? "300px" : "0", transition: "max-height 0.5s ease" }}>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.9rem", color: colors.textSecondary, lineHeight: 1.65, marginTop: "1rem", marginBottom: "0.8rem" }}>
                      {exp.description}
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      {exp.highlights.map(h => (
                        <span key={h} style={{
                          fontFamily: "'Raleway', sans-serif", fontSize: "0.68rem",
                          padding: "2px 10px", background: "rgba(139,159,232,0.1)",
                          border: "1px solid rgba(139,159,232,0.2)",
                          color: colors.periwinkleLight, borderRadius: "2px",
                        }}>{h}</span>
                      ))}
                    </div>
                  </div>

                  <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.68rem", color: colors.textMuted, marginTop: "0.8rem", letterSpacing: "0.1em" }}>
                    {activeIdx === i ? "▲ collapse" : "▼ expand"}
                  </div>
                </div>
              </div>
            </RevealBox>
          ))}
        </div>
      </div>
    </section>
  );
}
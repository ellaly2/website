import { useState } from "react";
import { colors } from "../constants";
import { RevealBox } from "./shared";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" style={{ padding: "8rem 2rem 6rem", maxWidth: "700px", margin: "0 auto" }}>
      <RevealBox>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.periwinkle, marginBottom: "0.8rem" }}>Say Hello</p>
        <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: colors.moonGlow, marginBottom: "0.8rem" }}>Contact</h2>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "1rem", color: colors.textSecondary, lineHeight: 1.7, marginBottom: "3rem" }}>
          Whether you want to collaborate on a game, build something with robots, commission an illustration, or just nerd out about space — I'd love to hear from you.
        </p>
      </RevealBox>

      <RevealBox delay={0.15}>
        {sent ? (
          <div style={{ textAlign: "center", padding: "4rem 2rem", border: "1px solid rgba(139,159,232,0.2)", borderRadius: "4px" }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✦</div>
            <h3 style={{ fontFamily: "'Cinzel', serif", color: colors.moonGlow, marginBottom: "0.5rem" }}>Message Sent!</h3>
            <p style={{ fontFamily: "'Raleway', sans-serif", color: colors.textSecondary }}>I'll get back to you soon. Thank you for reaching out.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {["name", "email"].map(field => (
              <div key={field}>
                <label style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: colors.textMuted, display: "block", marginBottom: "0.5rem" }}>
                  {field === "name" ? "Your Name" : "Email Address"}
                </label>
                <input
                  type={field === "email" ? "email" : "text"}
                  value={formState[field]}
                  onChange={e => setFormState(s => ({ ...s, [field]: e.target.value }))}
                  style={{
                    width: "100%", padding: "0.9rem 1rem",
                    background: "rgba(14,18,38,0.7)",
                    border: "1px solid rgba(139,159,232,0.2)",
                    borderRadius: "2px", color: colors.textPrimary,
                    fontFamily: "'Raleway', sans-serif", fontSize: "0.9rem",
                    outline: "none", boxSizing: "border-box", transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderColor = colors.periwinkle}
                  onBlur={e => e.target.style.borderColor = "rgba(139,159,232,0.2)"}
                />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: colors.textMuted, display: "block", marginBottom: "0.5rem" }}>Message</label>
              <textarea
                value={formState.message}
                onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                rows={5}
                style={{
                  width: "100%", padding: "0.9rem 1rem",
                  background: "rgba(14,18,38,0.7)",
                  border: "1px solid rgba(139,159,232,0.2)",
                  borderRadius: "2px", color: colors.textPrimary,
                  fontFamily: "'Raleway', sans-serif", fontSize: "0.9rem",
                  outline: "none", resize: "vertical", boxSizing: "border-box", transition: "border-color 0.3s",
                }}
                onFocus={e => e.target.style.borderColor = colors.periwinkle}
                onBlur={e => e.target.style.borderColor = "rgba(139,159,232,0.2)"}
              />
            </div>
            <button
              onClick={() => { if (formState.name && formState.email && formState.message) setSent(true); }}
              style={{
                fontFamily: "'Raleway', sans-serif", fontSize: "0.82rem", letterSpacing: "0.18em", textTransform: "uppercase",
                padding: "1rem 2.5rem", alignSelf: "flex-start",
                background: colors.periwinkle, color: colors.night,
                border: "none", borderRadius: "2px", cursor: "pointer", transition: "all 0.3s ease",
              }}
              onMouseEnter={e => { e.target.style.background = colors.periwinkleLight; }}
              onMouseLeave={e => { e.target.style.background = colors.periwinkle; }}
            >
              Send Message ✦
            </button>
          </div>
        )}
      </RevealBox>

      <RevealBox delay={0.25}>
        <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid rgba(139,159,232,0.1)", display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
          {["GitHub", "LinkedIn", "itch.io", "Twitter"].map(platform => (
            <a key={platform} href="#" style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "0.78rem", letterSpacing: "0.18em",
              textTransform: "uppercase", color: colors.textMuted, textDecoration: "none", transition: "color 0.3s",
            }}
              onMouseEnter={e => e.target.style.color = colors.periwinkleLight}
              onMouseLeave={e => e.target.style.color = colors.textMuted}
            >
              {platform}
            </a>
          ))}
        </div>
      </RevealBox>
    </section>
  );
}

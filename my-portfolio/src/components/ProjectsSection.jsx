import { useState } from "react";
import { colors } from "../constants";
import { projects } from "../data";
import { RevealBox } from "./shared";

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <RevealBox delay={index * 0.1}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative", overflow: "hidden", padding: "2rem",
          background: hovered ? "rgba(20,25,48,0.95)" : "rgba(14,18,38,0.7)",
          border: `1px solid ${hovered ? project.color + "55" : "rgba(139,159,232,0.12)"}`,
          borderRadius: "4px", transition: "all 0.4s ease",
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${project.color}18` : "none",
          display: "flex", flexDirection: "column", gap: "1rem",
        }}
      >
        {/* Top accent bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "2px",
          background: project.color, opacity: hovered ? 1 : 0.4, transition: "opacity 0.3s",
        }} />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: project.color, opacity: 0.9 }}>
              {project.type}
            </span>
            <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.1rem", color: colors.moonGlow, margin: "0.3rem 0 0", letterSpacing: "0.04em", lineHeight: 1.3 }}>
              {project.title}
            </h3>
          </div>
          <span style={{ fontSize: "1.8rem", flexShrink: 0, marginLeft: "1rem" }}>{project.icon}</span>
        </div>

        {/* Description */}
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.9rem", color: colors.textSecondary, lineHeight: 1.65, margin: 0 }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "0.68rem", letterSpacing: "0.1em",
              padding: "3px 10px", border: `1px solid ${project.color}40`,
              color: project.color, borderRadius: "2px",
            }}>{tag}</span>
          ))}
        </div>

        {/* Link */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem",
            letterSpacing: "0.15em", textTransform: "uppercase",
            color: project.color, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
            marginTop: "auto", transition: "opacity 0.2s",
            opacity: hovered ? 1 : 0.7,
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "1"}
          onMouseLeave={e => e.currentTarget.style.opacity = hovered ? "1" : "0.7"}
        >
          View Project →
        </a>
      </div>
    </RevealBox>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "8rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <RevealBox>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.periwinkle, marginBottom: "0.8rem" }}>What I've Built</p>
        <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: colors.moonGlow, marginBottom: "0.8rem" }}>Projects</h2>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "1rem", color: colors.textSecondary, maxWidth: "480px", lineHeight: 1.7, marginBottom: "3.5rem" }}>
          A selection of things I've made — from AI and machine learning to games and full-stack apps.
        </p>
      </RevealBox>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
        {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
      </div>
    </section>
  );
}
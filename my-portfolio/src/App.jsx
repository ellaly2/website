import { useState, useEffect } from "react";
import { colors } from "./constants";
import StarField from "./components/StarField";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ArtSection from "./components/ArtSection";
import ContactSection from "./components/ContactSection";

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(139,159,232,0.08)", padding: "2rem", textAlign: "center" }}>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem", letterSpacing: "0.15em", color: colors.textMuted }}>
      </p>
    </footer>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    const sections = ["home", "projects", "experience", "art", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const id = e.target.id;
            setActiveNav(id.charAt(0).toUpperCase() + id.slice(1));
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;600&family=Raleway:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { width: 100%; min-height: 100vh; }
        body { background: #0A0D1A; overflow-x: hidden; }
        @keyframes starTwinkle {
          0%, 100% { opacity: var(--base-opacity, 0.6); transform: scale(1); }
          50% { opacity: 0.15; transform: scale(0.7); }
        }
        @keyframes shootingStar {
          0% { opacity: 0; transform: translateX(0) translateY(0); }
          5% { opacity: 1; }
          30% { opacity: 0; transform: translateX(120px) translateY(60px); }
          100% { opacity: 0; transform: translateX(120px) translateY(60px); }
        }
        @keyframes moonFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0D1A; }
        ::-webkit-scrollbar-thumb { background: rgba(139,159,232,0.3); border-radius: 3px; }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: `
          radial-gradient(ellipse at 20% 10%, rgba(107,127,212,0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 80%, rgba(139,159,232,0.08) 0%, transparent 50%),
          #0A0D1A
        `,
        color: colors.textPrimary,
        position: "relative",
      }}>
        <StarField />
        <NavBar active={activeNav} setActive={setActiveNav} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <HeroSection setActive={setActiveNav} />
          <ProjectsSection />
          <ExperienceSection />
          <ArtSection />
          <ContactSection />
          <Footer />
        </div>
      </div>
    </>
  );
}

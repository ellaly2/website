import { useState, useEffect } from "react";
import { colors } from "../constants";

export default function NavBar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = ["Home", "Projects", "Experience", "Art", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2.5rem", height: "64px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(10,13,26,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid rgba(139,159,232,0.15)` : "none",
      transition: "all 0.4s ease",
    }}>
      <div
        onClick={() => { setActive("Home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: "1.1rem", color: colors.periwinkleLight,
          letterSpacing: "0.1em", cursor: "pointer",
        }}
      >
        ✦ COSMO.DEV
      </div>

      <div style={{ display: "flex", gap: "2rem" }}>
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => {
              setActive(item);
              document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.82rem", letterSpacing: "0.15em", textTransform: "uppercase",
              color: active === item ? colors.periwinkleLight : colors.textMuted,
              transition: "color 0.3s", padding: "4px 0",
              borderBottom: active === item ? `1px solid ${colors.periwinkle}` : "1px solid transparent",
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}

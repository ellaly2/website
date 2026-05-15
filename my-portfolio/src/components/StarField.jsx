import { STARS, SHOOTING_STARS } from "../data";

export default function StarField() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        {STARS.map((s) => (
          <circle
            key={s.id}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.size}
            fill="white"
            opacity={s.opacity}
            style={{
              animation: `starTwinkle ${s.duration}s ease-in-out infinite`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
        {SHOOTING_STARS.map((s) => (
          <line
            key={s.id}
            x1={`${s.x}%`} y1={`${s.y}%`}
            x2={`${s.x + 8}%`} y2={`${s.y + 4}%`}
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{
              opacity: 0,
              animation: `shootingStar ${s.duration}s ease-out infinite`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

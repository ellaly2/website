import { colors } from "./constants";

export const STARS = Array.from({ length: 180 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.2 + 0.4,
  opacity: Math.random() * 0.7 + 0.3,
  duration: Math.random() * 4 + 2,
  delay: Math.random() * 5,
}));

export const SHOOTING_STARS = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  x: Math.random() * 60 + 10,
  y: Math.random() * 40,
  duration: Math.random() * 2 + 1.5,
  delay: Math.random() * 12 + i * 5,
}));

export const skills = [
  { name: "Game Development", icon: "🎮", tags: ["Unity", "Godot", "C#", "GDScript", "Physics"] },
  { name: "Robotics", icon: "🤖", tags: ["ROS", "Python", "C++", "Embedded", "Sensors"] },
  { name: "Full Stack Dev", icon: "💻", tags: ["React", "Node.js", "TypeScript", "APIs", "Databases"] },
  { name: "Creative Arts", icon: "🎨", tags: ["Digital Art", "Character Design", "Concept Art", "UI/UX"] },
];

export const projects = [
  {
    title: "Celestial Drift",
    type: "Game Dev",
    description: "A 2D space exploration game with procedurally generated nebulae and gravity-based puzzle mechanics. Published on itch.io with 2k+ downloads.",
    tags: ["Unity", "C#", "Procedural Gen", "Physics"],
    color: colors.accent,
    icon: "🌌",
    link: "#",
  },
  {
    title: "ARIA — Autonomous Robot",
    type: "Robotics",
    description: "Autonomous navigation system for a differential-drive robot using SLAM and a custom obstacle-avoidance algorithm built on ROS2.",
    tags: ["ROS2", "Python", "SLAM", "LiDAR"],
    color: colors.periwinkle,
    icon: "🤖",
    link: "#",
  },
  {
    title: "Sketchverse",
    type: "Full Stack",
    description: "Real-time collaborative drawing app with WebSocket-powered canvas sync, layer management, and cloud storage for 500+ active artists.",
    tags: ["React", "WebSockets", "Node.js", "Canvas API"],
    color: colors.accentWarm,
    icon: "✏️",
    link: "#",
  },
  {
    title: "Phantom Realms",
    type: "Game Dev",
    description: "Top-down roguelike with hand-painted assets, procedural dungeon generation, and a narrative that reacts to your playstyle.",
    tags: ["Godot", "GDScript", "Aseprite", "Narrative Design"],
    color: "#A8D8B0",
    icon: "👻",
    link: "#",
  },
  {
    title: "SwarmBot Controller",
    type: "Robotics",
    description: "Distributed control system for a swarm of 12 micro-robots using consensus algorithms and IR-based communication.",
    tags: ["C++", "Embedded", "Algorithms", "Bluetooth"],
    color: colors.periwinkleLight,
    icon: "🔬",
    link: "#",
  },
  {
    title: "Ink & Cosmos — Art Series",
    type: "Creative",
    description: "A series of 30 original digital illustrations exploring cosmic mythology — featured in an online gallery and sold as limited prints.",
    tags: ["Procreate", "Digital Art", "Illustration", "Print"],
    color: "#FFD4A8",
    icon: "🖼️",
    link: "#",
  },
];

export const experience = [
  {
    role: "Junior Robotics Engineer",
    company: "NeuraMotion Labs",
    period: "2024 – Present",
    description: "Developing motion planning algorithms for collaborative robotic arms. Built a custom ROS2 middleware layer that reduced latency by 40%.",
    highlights: ["ROS2", "C++", "Motion Planning", "Docker"],
    icon: "🦾",
  },
  {
    role: "Game Developer Intern",
    company: "Prismatic Studios",
    period: "Summer 2023",
    description: "Shipped two mobile mini-games and contributed core gameplay systems to an unreleased title. Owned the physics-based movement system end-to-end.",
    highlights: ["Unity", "C#", "Mobile", "Agile"],
    icon: "🎮",
  },
  {
    role: "Undergraduate Researcher",
    company: "HCI & Robotics Lab",
    period: "2022 – 2023",
    description: "Investigated human-robot interaction patterns in shared workspaces. Co-authored a paper submitted to ICRA 2023.",
    highlights: ["Research", "Python", "Data Analysis", "ROS"],
    icon: "🔬",
  },
  {
    role: "Freelance Creative Developer",
    company: "Self-Employed",
    period: "2021 – Present",
    description: "Building interactive web experiences, custom tools for artists, and game jam entries. Portfolio of 20+ completed projects for clients worldwide.",
    highlights: ["React", "Three.js", "Freelance", "Game Jams"],
    icon: "🌠",
  },
];

export const artworks = [
  { title: "Nebula Witch", medium: "Digital", color: "#7B6FD4" },
  { title: "Iron Bloom", medium: "Ink + Digital", color: "#4A8F7B" },
  { title: "Starfall", medium: "Digital", color: "#8B6FAA" },
  { title: "Circuit Garden", medium: "Procreate", color: "#6B8FB8" },
  { title: "The Last Cosmonaut", medium: "Digital", color: "#C4785A" },
  { title: "Bioluminescent", medium: "Digital", color: "#4A9F8A" },
];

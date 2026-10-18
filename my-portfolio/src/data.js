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
    title: "Fine-Tuning Segment Anything Model",
    type: "Machine Learning",
    description: "Fine-tuned Meta's SAM model to produce better segmentations of brain tumors, improving medical imaging accuracy for clinical use cases.",
    tags: ["Python", "PyTorch", "SAM", "Computer Vision", "Medical AI"],
    color: colors.accent,
    icon: "🧠",
    link: "https://www.youtube.com/watch?v=DGHAxlcROsQ",
  },
  {
    title: "Maze Craze",
    type: "Game Dev · AI",
    description: "A maze race game where you compete against an A* pathfinding AI to reach the exit while evading an RL agent that learns from your movements over time to hunt you down. The maze is generated using Depth-First Search",
    tags: ["Unity", "C#", "A* Pathfinding", "Reinforcement Learning"],
    color: colors.periwinkle,
    icon: "🌀",
    link: "https://github.com/pimkwansomchit/CMPT310_MazeGame",
  },
  {
    title: "Hinto",
    type: "Word Game",
    description: "Guess the secret word with unlimited tries. Each guess returns semantic hints on how close you are — and a dog that changes expression based on how hot or cold you're getting.",
    tags: ["Word Game", "Semantic Similarity", "NLP"],
    color: "#F9D98A",
    icon: "🐶",
    link: "https://hinto.vercel.app/",
  },
  {
    title: "NomNomAI",
    type: "Full Stack",
    description: "An AI-powered recipe search app where users find meal ideas based on their preferences and ingredients already at home.",
    tags: ["React", "AI", "Node.js", "Recipe API"],
    color: colors.accentWarm,
    icon: "🍜",
    link: "https://github.com/IsithaT/NomNomAI.git",
  },
  {
    title: "CalcQuest",
    type: "Game Dev · Ed-Tech",
    description: "A game-based learning website for young math learners featuring matching games, multiple choice challenges, and AI-powered tutors.",
    tags: ["React", "AI Tutor", "Game Design", "Education"],
    color: "#A8D8B0",
    icon: "🎮",
    link: "https://calcquest.vercel.app/",
  },
];

export const experience = [
  {
    role: "Junior XR Developer",
    company: "Coal Car Studio",
    location: "Burnaby, BC",
    period: "Jan 2026 – Aug 2026",
    description: "Supporting development of a new XR project by prototyping features and collaborating on gameplay systems. Improved tracking feature FPS from 11 to 72 for Cross Craft, an XR cross-stitching tutorial app. Trained a YOLOv8 model on different input resolutions to improve tracking efficiency.",
    highlights: ["Unity", "C#", "VR/AR", "Netcode", "YOLOv8", "XR"],
    icon: "🥽",
  },
  {
    role: "Robot Soccer Software Developer → Head",
    company: "Robot Soccer Club",
    location: "SFU",
    period: "Jan 2025 – Present",
    description: "Leading a team to develop tools including the club website, a project management tool, and a Discord bot. Writing C++ software for autonomous robotic soccer players with 30+ commits. Built a simulation UI in QML to visualise robot behaviours, implemented game state logic, and conducted unit tests for path planning.",
    highlights: ["C++", "QML", "Autonomous Systems", "Simulation", "Team Lead"],
    icon: "⚽",
  },
  {
    role: "Computer Science Peer Tutor",
    company: "SFU Computer Science Tutors",
    location: "SFU",
    period: "Sept 2024 – Aug 2022",
    description: "Provided over 70 hours of drop-in tutoring to support students across computing courses. Committed to 3+ hours of weekly office hours open to all CS students, adapting explanations to diverse learning styles through visual solutions and hands-on debugging.",
    highlights: ["Teaching", "Debugging", "Communication", "CS Fundamentals"],
    icon: "📚",
  },
];

export const artworks = [
  { src: "/assets/art_gallery/1.png" },
  { src: "/assets/art_gallery/2.png" },
  { src: "/assets/art_gallery/3.jpg" },
  { src: "/assets/art_gallery/4.jpg" },
  { src: "/assets/art_gallery/5.jpg" },
  { src: "/assets/art_gallery/6.jpg" },
  { src: "/assets/art_gallery/7.jpeg" },
  { src: "/assets/art_gallery/8.jpg" },
  { src: "/assets/art_gallery/9.jpg" },
  { src: "/assets/art_gallery/10.jpg" },
  { src: "/assets/art_gallery/11.jpg" },
  { src: "/assets/art_gallery/12.jpg" },
  { src: "/assets/art_gallery/13.jpg" },
  { src: "/assets/art_gallery/14.jpg" },
  { src: "/assets/art_gallery/15.jpg" },
  { src: "/assets/art_gallery/16.jpg" },
  { src: "/assets/art_gallery/17.jpg" },
  { src: "/assets/art_gallery/18.jpg" },
  { src: "/assets/art_gallery/19.jpg" },
  { src: "/assets/art_gallery/20.jpg" },
  { src: "/assets/art_gallery/21.png" },
  { src: "/assets/art_gallery/22.png" },
  { src: "/assets/art_gallery/23.jpg" },
  { src: "/assets/art_gallery/24.jpg" },
  { src: "/assets/art_gallery/25.jpg" },
  { src: "/assets/art_gallery/26.jpg" },
  { src: "/assets/art_gallery/27.jpg" },
  { src: "/assets/art_gallery/28.jpg" },
  { src: "/assets/art_gallery/29.png" },
  { src: "/assets/art_gallery/30.jpg" },
  { src: "/assets/art_gallery/31.jpg" },
];
import {
  Bot,
  ChartColumnBig,
  Globe2,
  LayoutGrid,
  Newspaper,
  Satellite,
  Users,
} from "lucide-react";

export const navigationItems = [
  { id: "hero", label: "Overview", icon: LayoutGrid },
  { id: "tracking", label: "ISS Tracking", icon: Satellite },
  { id: "people", label: "Crew", icon: Users },
  { id: "news", label: "News", icon: Newspaper },
  { id: "analytics", label: "Analytics", icon: ChartColumnBig },
  { id: "chat", label: "Orbital AI", icon: Bot },
];

export const heroStats = [
  { label: "Telemetry cadence", value: "15s sync" },
  { label: "Dashboard mode", value: "Mission live" },
  { label: "Map rendering", value: "Leaflet cinematic" },
  { label: "AI scope", value: "State-bound" },
];

export const floatingSignals = [
  "Aurora mesh online",
  "Telemetry relay nominal",
  "News cache warm",
  "Orbital AI standing by",
];

export const suggestedPrompts = [
  "Where is the ISS right now?",
  "How fast is the ISS moving?",
  "Summarize latest news",
  "How many astronauts are in space?",
];

export const systemIndicators = [
  { label: "Map", status: "Synced" },
  { label: "Telemetry", status: "Live" },
  { label: "News", status: "Cached" },
  { label: "AI", status: "Ready" },
  { label: "Orbit", status: "Tracked" },
];

export const orbitPoints = [
  { x: "10%", y: "32%", size: "h-2.5 w-2.5" },
  { x: "26%", y: "58%", size: "h-3 w-3" },
  { x: "46%", y: "24%", size: "h-2 w-2" },
  { x: "68%", y: "46%", size: "h-4 w-4" },
  { x: "84%", y: "30%", size: "h-2 w-2" },
];

export const categoryAccent = {
  space: "from-neon-cyan/60 to-neon-blue/40",
  science: "from-neon-violet/60 to-neon-blue/30",
  technology: "from-neon-pink/60 to-neon-violet/40",
};

export const externalLinks = {
  github: "https://github.com/",
  nasaStream: "https://www.youtube.com/watch?v=86YLFOog4GM",
  openNotify: "https://open-notify.org/",
  globe: Globe2,
};

import {
  Bot,
  Compass,
  FlaskConical,
  Flame,
  Leaf,
  Map,
  Sprout,
} from "lucide-react";

export const navItems = [
  { to: "/", label: "Overview", icon: Compass },
  { to: "/heat-map", label: "Heat Atlas", icon: Map },
  { to: "/environment", label: "Environmental Intelligence", icon: Leaf },
  { to: "/prediction", label: "AI Prediction", icon: Bot },
  { to: "/risk", label: "Heat Risk", icon: Flame },
  { to: "/mitigation", label: "Mitigation", icon: Sprout },
  { to: "/methodology", label: "Methodology", icon: FlaskConical },
] as const;
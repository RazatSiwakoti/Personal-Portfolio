// techIcons.ts: logo + brand colour for every skill / technology (used by Skills and Projects)
import type { IconType } from "react-icons";
import { FaAws, FaJava, FaRocket } from "react-icons/fa";
import {
  SiClaude,
  SiCplusplus,
  SiCss,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiNextdotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbBrandAzure, TbSql } from "react-icons/tb";

// Logo + brand colour for each skill. "currentColor" = black in light mode, white in dark mode
export const TECH_ICONS: Record<string, { icon: IconType; color: string }> = {
  Python: { icon: SiPython, color: "#3776AB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#E8C400" },
  Java: { icon: FaJava, color: "#E76F00" },
  SQL: { icon: TbSql, color: "#336791" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#663399" },
  React: { icon: SiReact, color: "#149ECA" },
  "Next.js": { icon: SiNextdotjs, color: "currentColor" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  "scikit-learn": { icon: SiScikitlearn, color: "#F7931E" },
  pandas: { icon: SiPandas, color: "#E70488" },
  NumPy: { icon: SiNumpy, color: "#4DABCF" },
  OpenCV: { icon: SiOpencv, color: "#5C3EE8" },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "currentColor" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Jupyter: { icon: SiJupyter, color: "#F37626" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  Vercel: { icon: SiVercel, color: "currentColor" },
  "Claude Code": { icon: SiClaude, color: "#D97757" },
  "C++": { icon: SiCplusplus, color: "#00599C" },
  AWS: { icon: FaAws, color: "#FF9900" },
  Azure: { icon: TbBrandAzure, color: "#0078D4" },
  // No official Antigravity logo in the icon library: generic rocket for now
  Antigravity: { icon: FaRocket, color: "#4285F4" },
};

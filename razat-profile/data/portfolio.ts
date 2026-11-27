// portfolio.ts: all the text content for the sections below the hero.
// Edit your details here; the components read from this file.

/* ===================== EXPERIENCE ===================== */

export const openToWork = {
  title: "Open to work",
  headline: "Looking for my first role in software engineering or IT",
  location: "Sydney, NSW",
  workTypes: "Open to any software engineering or IT role",
};

export type Job = {
  role: string;
  company: string;
  location: string;
  dates?: string; // e.g. "Mar 2023 – Present". Leave out to hide it
  points: string[];
};

export const jobs: Job[] = [
  {
    role: "Crew Member", // TODO: check this is your exact job title
    company: "McDonald's",
    location: "Bondi Beach, NSW",
    // dates: "Mon YYYY – Present", // TODO: add your dates
    points: [
      "Served customers in a fast-paced, high-volume restaurant",
      "Worked with the team to keep orders accurate and on time during peak hours",
      "Followed food safety and hygiene procedures on every shift",
    ],
  },
];

/* ===================== EDUCATION ===================== */

export type Degree = {
  degree: string;
  major?: string;
  school?: string; // university name. Leave out to hide it
  years: string;
  current?: boolean; // shows a "Current" badge
  gpa?: string;
  coursework: string[]; // subject names. Empty = section hidden
};

export const education: Degree[] = [
  {
    degree: "Master of Information Technology",
    // school: "", // TODO: add from transcript
    years: "2025 – 2027",
    current: true,
    coursework: [], // TODO: add from transcript
  },
  {
    degree: "Bachelor of Software Engineering",
    major: "Artificial Intelligence",
    // school: "", // TODO: add from transcript
    years: "2022 – 2024",
    gpa: "6.08 / 7",
    coursework: [], // TODO: add from transcript
  },
];

/* ===================== SKILLS ===================== */
// Icons live in components/Skills.tsx (matched by name)

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Languages",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Java",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "FastAPI",
      "scikit-learn",
      "pandas",
      "NumPy",
      "OpenCV",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "PostgreSQL",
      "Jupyter",
      "Figma",
      "Vercel",
      "Claude Code",
    ],
  },
];

/* ===================== PROJECTS ===================== */
// image: put a screenshot in public/images/projects/ and set e.g. "/images/projects/eduguard.png"
// tech: names must match the logo list in components/techIcons.ts to show a logo

export type Project = {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    name: "EduGuard",
    description:
      "Automated system that detects and monitors at-risk students, with a machine learning engine behind a web dashboard.",
    tech: ["React", "Tailwind CSS", "FastAPI", "PostgreSQL", "scikit-learn"],
    github: "https://github.com/RazatSiwakoti/EduGuard",
  },
  {
    name: "Phishing Detection",
    description:
      "Security analytics project that detects phishing across three layers: email text and headers, URLs and webpages, and HTTP/network traffic.",
    tech: ["Python", "Jupyter", "pandas", "scikit-learn"],
    github:
      "https://github.com/RazatSiwakoti/Phising-Detection-Using-Security-Analytics",
  },
  {
    name: "Employee Management System",
    description:
      "Java application for managing employee records, with both a Swing GUI and a command-line interface, validation and search.",
    tech: ["Java"],
    github: "https://github.com/RazatSiwakoti/Employee-Management-System",
  },
  {
    name: "Heart Attack Prediction",
    description:
      "Machine learning model that uses logistic regression to predict the likelihood of a heart attack from health data.",
    tech: ["Python", "pandas", "NumPy", "scikit-learn"],
    github: "https://github.com/RazatSiwakoti/Heart-Attack-Prediction",
  },
  {
    name: "Multimodal Face & Speech",
    description:
      "Python system that combines real-time face detection with interactive speech recognition.",
    tech: ["Python", "OpenCV"],
    github:
      "https://github.com/RazatSiwakoti/Multimodal-Magic-A-Fusion-of-Face-Detection-and-Speech-Recognition",
  },
  {
    name: "Personal Portfolio",
    description:
      "This website: a responsive portfolio with dark mode, scroll animations and a pixel photo transition.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/RazatSiwakoti/Personal-Portfolio",
    live: "https://razat-siwakoti.vercel.app",
  },
];

/* ===================== CONTACT ===================== */

export const contact = {
  email: "razathood07@gmail.com",
  linkedin: "https://www.linkedin.com/in/razat-siwakoti-117541270",
  github: "https://github.com/RazatSiwakoti",
  location: "Sydney, NSW",
};

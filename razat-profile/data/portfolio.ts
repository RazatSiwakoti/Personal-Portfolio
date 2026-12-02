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
    role: "Crew Coach",
    company: "McDonald's",
    location: "Bondi Beach, NSW",
    dates: "Jan 2022 – Present",
    points: [
      "Trained and coached 50+ crew members in food preparation standards, kitchen procedures and operational workflows.",
      "Coordinated kitchen activities during peak hours with 20+ orders while maintaining quality and service standards.",
      "Maintained food safety and hygiene standards throug rountine temperature checks, stock rotation and compliance logging.",
    ],
  },
];

/* ===================== EDUCATION ===================== */

export type Degree = {
  degree: string;
  major?: string;
  school?: string; // university name. Leave out to hide it
  years: string; // shown top right, e.g. "2025 – Current"
  current?: boolean; // adds a pulsing green dot next to the dates
  gpa?: string;
  grade?: string; // word shown after the GPA, e.g. "Distinction"
  coursework: string[]; // subject names. Empty = section hidden
};

export const education: Degree[] = [
  {
    degree: "Master of Information Technology",
    school: "King's Own Institute",
    years: "2025 – Current",
    gpa: "4.14 / 5",
    grade: "Distinction",
    current: true,
    coursework: [
      "Database design",
      "Statistics and Data Analysis",
      "Web Development",
      "Cybersecurity",
      "Security Analysis",
      "Cloud Security",
    ],
  },
  {
    degree: "Bachelor of Software Engineering",
    major: "Artificial Intelligence",
    school: "Torrens University Australia",
    years: "2022 – 2024",
    gpa: "6.08 / 7",
    grade: "Distinction",
    coursework: [
      "Software Engineering",
      "Algorithms and Data Structures",
      "Computer Graphics",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning and LLMs",
      "Agile Software Development",
    ],
  },
];

/* ===================== SKILLS ===================== */
// Logos live in components/techIcons.ts (matched by name)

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
      "C++",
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
      "AWS",
      "Azure",
      "Antigravity",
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
    name: "EdGuard",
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
];

/* ===================== CONTACT ===================== */

export const contact = {
  email: "razathood07@gmail.com",
  linkedin: "https://www.linkedin.com/in/razat-siwakoti-117541270",
  github: "https://github.com/RazatSiwakoti",
  location: "Sydney, NSW",
};

/* ===================== CERTIFICATES & AWARDS ===================== */

export type Award = {
  title: string;
  subject?: string;
  school: string;
  event?: string;
  year?: string; // TODO: add the year if you want it shown
};

export const awards: Award[] = [
  {
    title: "Academic Excellence Award",
    subject: "BUS708 – Statistics and Data Analysis",
    school: "King's Own Institute",
    event: "Student Awards Recognition",
  },
];

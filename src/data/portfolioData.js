// ── Personal Info ─────────────────────────────────────────────
export const personal = {
  name: "Mredul Kanthy Dhar",
  firstName: "Mredul",
  lastName: "Kanthy Dhar",
  designation: "Frontend Developer",
  tagline: "I craft pixel-perfect, performant web experiences that people actually enjoy using.",
  email: "mreduldhar237@gmail.com",
  phone: "+880 1317 470677",
  whatsapp: "+880 1317 470677",
  location: "Sylhet, Bangladesh",
  resumeUrl: "https://drive.google.com/file/d/1aUGDyJXlH5ImllFCfdqD-4BNn3tYyUeB/view?usp=drive_link", // Replace with actual resume URL
  profileImage: "https://res.cloudinary.com/dc76lmtwv/image/upload/f_auto,q_auto/profile-mredul_cojgqh",
  socials: {
    github:   "https://github.com/mreduldhar",
    linkedin: "https://linkedin.com/in/mreduldhar/",
    facebook: "https://facebook.com/mreduldhar237",
  },
};

// ── About ─────────────────────────────────────────────────────
export const about = {
  paragraphs: [
    "I'm a passionate Frontend Developer based in Sylhet, Bangladesh. My journey into programming started in my first year of university when I built a simple calculator and was instantly hooked — the idea that I could create something from nothing but logic and creativity felt almost magical.",
    "Since then, I've immersed myself in the JavaScript ecosystem, falling in love with React.js and the art of building interfaces that are not just functional, but genuinely delightful to use. I obsess over the details — smooth animations, intuitive interactions, responsive layouts — because I believe great software respects the user's time and intelligence.",
    "Outside of code, I'm an avid reader, a casual chess player, and someone who can spend hours watching tech YouTube. I believe in continuous learning and try to build at least one side project every month to sharpen my skills.",
  ],
  stats: [
    { label: "Projects Completed", value: 1 },
    { label: "GitHub Repos",       value: 60 },
    { label: "Years Learning",     value: 2  },
  ],
};

// ── Skills ────────────────────────────────────────────────────
export const skillCategories = [
  {
    category: "Frontend",
    icon: "💻",
    skills: [
      { name: "React.js",    level: 88 },
      { name: "JavaScript",  level: 85 },
      { name: "Tailwind CSS",level: 90 },
      { name: "HTML / CSS",  level: 95 },
      { name: "Next.js",     level: 50 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js",    level: 50 },
      { name: "Express.js", level: 65 },
      { name: "MongoDB",    level: 60 },
      { name: "REST APIs",  level: 70 },
      { name: "Firebase",   level: 60 },
    ],
  },
  {
    category: "Tools & Others",
    icon: "🛠",
    skills: [
      { name: "Git / GitHub",    level: 85 },
      { name: "Figma",           level: 70 },
      { name: "VS Code",         level: 95 },
      { name: "Framer Motion",   level: 60 },
      { name: "Webpack / Vite",  level: 60 },
    ],
  },
];

// ── Education ─────────────────────────────────────────────────
export const education = [
  {
    id: 1,
    degree: "B.Sc in Computer Science & Engineering",
    institution: "Metropolitan University, Sylhet",
    shortName: "MU",
    duration: "2017 – 2022",
    result: "CGPA: 2.97 / 4.00",
    description:
      "Studied core CS fundamentals including data structures, algorithms, operating systems, computer networks, and software engineering. Completed a final-year thesis on optimizing React rendering performance.",
    courses: ["Data Structures", "Algorithms", "OS", "Computer Networks", "Software Engineering", "Database Systems"],
    logo: "🎓",
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Blue Bird School & College, Sylhet",
    shortName: "BBSC",
    duration: "2014 – 2016",
    result: "GPA: 3.92 / 5.00",
    description: "Completed science group with Mathematics, Physics, and Chemistry as major subjects.",
    courses: ["Mathematics", "Physics", "Chemistry", "Biology"],
    logo: "📚",
  },
];

// ── Experience ────────────────────────────────────────────────
export const experience = [
  {
    id: 1,
    role: "Junior Frontend Developer",
    company: "TechVenture BD",
    duration: "Jan 2024 – Present",
    type: "Full-time",
    description:
      "Working on a large-scale SaaS dashboard using React, TypeScript, and Tailwind CSS. Responsible for building reusable component libraries, improving Core Web Vitals scores, and collaborating with UI/UX designers.",
    achievements: [
      "Reduced initial load time by 35% through code splitting and lazy loading",
      "Built a reusable design system with 40+ components",
      "Improved Lighthouse performance score from 62 to 91",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    logo: "🚀",
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "DevCraft Solutions",
    duration: "Jul 2023 – Dec 2023",
    type: "Internship",
    description:
      "Contributed to client-facing web applications, fixed UI bugs, and developed new feature modules under senior developer guidance.",
    achievements: [
      "Completed 3 feature modules independently within 4 months",
      "Participated in agile sprints and daily standups",
    ],
    tech: ["React", "JavaScript", "CSS Modules", "Git"],
    logo: "💼",
  },
];

// ── Projects ──────────────────────────────────────────────────
export const projects = [
  {
    id: "portfolio",
    title: "Personal Portfolio",
    subtitle: "Frontend Developer Portfolio Website",
    category: "Frontend",
    thumbnail: "https://i.ibb.co/MyhqVPkb/thumbnail.png",
    description:
      "A modern and fully responsive personal portfolio website built to showcase my projects, skills, and experience. It features smooth animations, clean UI design, and a focus on performance and user experience.",
    
    techStack: {
      frontend: ["React.js", "Tailwind CSS", "Framer Motion", "React Router"],
      backend:  [],
      tools:    ["Vercel", "GitHub"],
    },

    liveUrl: "https://shakibul-islam-portfolio.vercel.app/", // replace later
    githubUrl: "https://github.com/mreduldhar/shakibul-islam-portfolio", // replace later

    screenshots: [
      "https://i.ibb.co/MyhqVPkb/thumbnail.png",
    ],

    challenges: [
      "Designing a clean and professional UI without strong design experience.",
      "Implementing smooth animations using Framer Motion without affecting performance.",
      "Ensuring full responsiveness across all device sizes.",
    ],

    featured: true,
  },

  // keep your other projects (TaskFlow etc.) below
];

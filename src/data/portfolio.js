export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Awards", href: "#awards" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  name: "Chen Jie Hui",
  tagline: "Final-year Computer Science @ Sunway University · CGPA 3.9",
  // Cycled one at a time under the tagline.
  roles: [
    "Full-Stack Developer",
    "Ex-EY Technology Consultant",
    "President, Sunway Tech Club",
    "Azure ×4 & Cisco CCNA Certified",
  ],
  openTo: "Open to software engineering internships & graduate roles · From January 2027",
  blurb:
    "Full-stack developer who has shipped 6+ web, mobile and desktop projects with React, Next.js, TypeScript and Node.js, from an AI language-learning app to enterprise web components at EY. An elected student leader who turns ideas into working products and thrives in fast-moving, collaborative teams.",
  photo: "/images/Profile.webp",
  resumeUrl: "/Chen_Jie_Hui_Resume.pdf",
  location: "Puchong, Selangor, Malaysia",
};

export const socials = {
  email: "chenjiehui99@gmail.com",
  linkedin: "https://www.linkedin.com/in/jie-hui-chen/",
  github: "https://github.com/JieHuiC99",
};

export const about = {
  paragraph:
    "Final-year Computer Science student at Sunway University (CGPA 3.9/4.0, 6× Dean's List) and full-stack developer. I recently completed a Technology Consultant internship in EY's Digital Engineering team, building and optimizing production web components on Sitecore CMS and testing API performance under high load. For my final year project I'm building a multimodal conversational AI app for language learning, with voice practice and FSRS-based revision, using Expo, Django REST and Supabase. Outside class I lead Sunway Tech Club as President and run design for the AWS Student Builder Group. I like shipping practical products quickly, with people who care about the details.",
  stats: [
    { label: "CGPA", value: "3.9 / 4.0" },
    { label: "Expected Graduation", value: "Jan 2027" },
    { label: "Languages", value: "English · Chinese" },
    { label: "Based In", value: "Selangor, MY" },
  ],
};

export const experience = [
  {
    id: "ey",
    role: "Technology Consultant Intern, Digital Engineering",
    org: "EY",
    date: "Jan 2026 – Apr 2026",
    icon: "briefcase",
    description:
      "Built and optimized production web components for client sites in an Agile consulting team.",
    highlights: [
      "Developed and optimized web components using Sitecore CMS, HTML, CSS and JSON",
      "Improved site performance through asset optimization and minification workflows",
      "Evaluated API performance under high-load scenarios",
      "Earned Microsoft Azure, AI, Data and Security certifications",
      "Collaborated in Agile consulting teams to deliver client-aligned solutions",
    ],
    image: "/images/EY.webp",
  },
  {
    id: "adlp",
    role: "Prototype Lead, Axiata Digital Leaders Programme (ADLP) for Girls × Codex",
    org: "Axiata Foundation · Emerging Leaders Asia · Codex",
    date: "Sep 2026",
    icon: "rocket",
    description:
      "Selected as 1 of 79 participants from 590 applicants for a five-day AI startup hackathon spanning positioning, design thinking, pitching and coding.",
    highlights: [
      "Selected as 1 of 79 from 590 applicants",
      "Led development of KenaScam on the Digital Safety & Scam track",
      "Rebuilt the prototype from scratch in under 9 hours after mentor feedback",
      "Pitched the product to the cohort and industry mentors",
    ],
    image: "/images/ADLP.webp",
  },
  {
    id: "president-stc",
    role: "President, Sunway Tech Club",
    org: "Sunway University",
    date: "Apr 2026 – Present",
    icon: "users",
    description:
      "Spearheading club strategy and partnerships, positioning Sunway Tech Club as a leading student tech community through flagship events and industry collaborations.",
    highlights: [
      "Lead club strategy, flagship events and industry partnerships",
      "Previously Secretary (Apr 2025 – Mar 2026): managed communications with industry companies",
      "Management Executive (Apr 2024 – Mar 2025): event logistics, proposals and venue bookings",
    ],
    image: "/images/STC_Secretary.webp",
  },
  {
    id: "aws-sbg",
    role: "Visual & Design Director",
    org: "AWS Student Builder Group",
    date: "Jan 2026 – Present",
    icon: "design",
    description: "Drive branding, design and creative direction for student initiatives, events and workshops.",
    image: null,
  },
  {
    id: "student-rep",
    role: "Student Representative, Bachelor of Computer Science",
    org: "Sunway University",
    date: "Sep 2025 – Sep 2026",
    icon: "voice",
    description:
      "Attended meetings with lecturers and faculty management to communicate student feedback and improve the programme.",
    image: null,
  },
  {
    id: "beijing",
    role: "Beijing Mobility Programme: AI Short Course",
    org: "North China University of Technology, Beijing",
    date: "Aug 2025 – Sep 2025",
    icon: "graduation",
    description:
      "Completed 80 hours of lectures and practicals in Database Fundamentals and Machine Learning, with industry exposure through visits to Ant Group and iFLYTEK.",
    image: "/images/NCUT.webp",
  },
  {
    id: "cwb",
    role: "Mentee, Code; Without Barriers",
    org: "Mentorship Programme",
    date: "May 2025 – Jun 2025",
    icon: "team",
    description:
      "Attended remote mentoring sessions, career talks and workshops led by Microsoft professionals, focused on diversity and growth in the tech industry.",
    image: "/images/CodeWithoutBarriers.webp",
  },
  {
    id: "susthack",
    role: "Winner, SustHack Hackathon",
    org: "Sunway University · Singapore Polytechnic",
    date: "Apr 2025",
    icon: "trophy",
    description:
      "Won with EcoHome, a solar-powered net-zero housing solution aligned with SDG 7, engaging industry stakeholders and pitching alongside Singapore Polytechnic.",
    image: "/images/SustHack Winner.webp",
  },
  {
    id: "susc",
    role: "External Relations Executive, Student Council",
    org: "Sunway University",
    date: "Oct 2024 – Aug 2025",
    icon: "handshake",
    description:
      "Managed vendors, sponsors and campus-wide events: secured sponsors for Battle of the Brains and Sunway Global Fair, led Rumah Terbuka Sunway and supported vendor operations at SunFest.",
    image: "/images/SUSC.webp",
  },
  {
    id: "aiesec",
    role: "Sales & Customer Experience Executive",
    org: "AIESEC",
    date: "Apr 2024 – Mar 2025",
    icon: "megaphone",
    description: "Promoted exchange projects to 100+ students and delivered peer development workshops.",
    image: null,
  },
];

// Featured projects get a large case-study card; the rest go in "Other projects".
export const projects = [
  {
    title: "A Multimodal Conversational AI Approach for Language Learning with Voice Practice and FSRS-Based Revision",
    img: "/images/Lotl.webp",
    featured: true,
    label: "Final Year Project",
    problem:
      "Language learners rarely get enough speaking practice or quick feedback, and forget new words soon after learning them.",
    built:
      "A voice-first app where learners speak with an AI partner, get instant grammar feedback, and revise new words with FSRS spaced-repetition flashcards, plus roleplay scenarios and JLPT exam prep.",
    desc: "A voice-first app where learners speak with an AI partner, get instant grammar feedback and revise new words with FSRS spaced-repetition flashcards, plus roleplay and JLPT exam prep.",
    impact: "Final year project · voice AI + FSRS spaced repetition",
    category: "Mobile",
    tags: ["Expo", "React Native", "TypeScript", "Django REST", "Supabase", "Groq API", "py-fsrs"],
  },
  {
    title: "WalkLah: Pedestrian Navigation & Obstacle Reporting",
    img: "/images/WalkLah.webp",
    featured: true,
    label: "Full-stack · Maps",
    problem:
      "Malaysian neighbourhoods are often hard to walk: blocked pavements, missing crossings and construction that normal map apps don't know about.",
    built:
      "A walking-route app that compares the normal route with one that avoids user-reported obstacles, with an operator review step for reports and an infrastructure dashboard.",
    desc: "A walking-route app for Malaysian neighbourhoods that compares the normal route with one avoiding user-reported obstacles, plus an operator review step and an infrastructure dashboard.",
    impact: "Obstacle-aware routing on real OpenStreetMap data",
    category: "Full-stack",
    tags: ["React", "TypeScript", "Vite", "MapLibre", "Python", "FastAPI", "NetworkX", "OSMnx"],
  },
  {
    title: "KenaScam: Scam Awareness Platform",
    img: "/images/KenaScam.webp",
    featured: true,
    label: "ADLP for Girls Hackathon",
    problem:
      "Scam stories are scattered across social media, so Gen Z users rarely see the patterns until it's too late.",
    built:
      "A platform that gathers Malaysian scam stories into one place: a trend web clustering scams across platforms, a scam radar heat map, a weekly digest, translation, an AI assistant that cites real sources, and a \"Kena or Not?\" scam simulation.",
    desc: "A Gen Z scam-awareness platform that connects scam stories scattered across social media: a trend web, a scam radar heat map, an AI assistant that cites real sources, and a \"Kena or Not?\" simulation.",
    impact: "Led development · rebuilt from scratch in under 9 hours · 1 of 79 from 590 applicants",
    demo: "https://adlp-kena-scam.vercel.app/",
    category: "Next.js",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "OpenAI SDK"],
  },
  {
    title: "Talent Acquisition Resume Platform",
    img: "/images/TopCruit.webp",
    desc: "An AI-powered talent acquisition platform built at HackAttack Hackathon to filter resumes and rank candidates efficiently, with a Node.js and JSON-based backend for user authentication.",
    impact: "Built at HackAttack Hackathon · AI resume ranking",
    github: "https://github.com/JieHuiC99/TopCruit",
    category: "JavaScript",
    tags: ["JavaScript", "Node.js", "HTML/CSS"],
  },
  {
    title: "NutriCycle: Food Donation Prototype",
    img: "/images/NutriCycle.webp",
    desc: "A Scala OOP-based food donation system with FXML interface, enabling meal tracking, rewards, and reports aligned with SDG 2: Zero Hunger.",
    github: "https://github.com/JieHuiC99/OOP-Scala-Final-Project",
    category: "Scala",
    tags: ["Scala", "OOP", "FXML"],
  },
  {
    title: "Bird-Themed Electron Timer App",
    img: "/images/Timer.webp",
    desc: "A bird-themed timer desktop app built with Electron, Node.js, HTML, CSS, and JSON for state management.",
    github: "https://github.com/JieHuiC99/Bird-Themed-Timer",
    category: "Electron",
    tags: ["Electron", "Node.js"],
  },
  {
    title: "CTTech: Tech E-Commerce Website",
    img: "/images/CTTech.webp",
    desc: "A responsive homepage for a tech accessories e-commerce site using HTML, CSS, and JavaScript.",
    github: "https://github.com/JieHuiC99/CTTech-E-Commerce-Website",
    category: "JavaScript",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "EduHub: Classroom Management System",
    img: "/images/EduHub.webp",
    desc: "A classroom management system for attendance and timetables built in Python with a responsive web interface.",
    github: "https://github.com/JieHuiC99/EduHub-Classroom-Management-System",
    category: "Python",
    tags: ["Python"],
  },
  {
    title: "Pokémon Ga Ole: Console Battle Game",
    img: "/images/Pokemon.webp",
    desc: "A console-based Pokémon battle game built with Java and OOP principles, implementing Pokémon classes, abilities, and combat logic.",
    github: "https://github.com/JieHuiC99/Pokemon-Ga-Ole",
    category: "Java",
    tags: ["Java", "OOP"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Languages & Backend",
    skills: ["Python", "Java", "JavaScript", "Node.js", "SQL"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Supabase", "GitHub", "Figma"],
  },
];

// Headline achievements, shown in the strip under the hero.
export const awards = [
  { icon: "grad", title: "6× Dean's List", detail: "Sunway University · CGPA 3.9 / 4.0" },
  { icon: "star", title: "1 of 79 selected", detail: "from 590 applicants · Axiata Digital Leaders Programme" },
  { icon: "trophy", title: "SustHack Winner", detail: "Hackathon with Singapore Polytechnic" },
  { icon: "medal", title: "Outstanding Leadership", detail: "Student LIFE Awards 2026 · Sunway University" },
];

// Full list for the Awards & Honours section, newest first.
export const honours = [
  { icon: "medal", title: "Outstanding Leadership Award", org: "Student LIFE Awards · Sunway University", year: "2026" },
  {
    icon: "grad",
    title: "6× Dean's List Award",
    org: "Sunway University",
    year: "2024 – 2026",
    detail: "Apr & Sep 2024 · Jan, Apr & Sep 2025 · May 2026",
  },
  { icon: "users", title: "Ultimate Team Player Award", org: "Student LIFE Awards · Sunway University", year: "2025" },
  { icon: "trophy", title: "Winner, SustHack Hackathon", org: "Sunway University & Singapore Polytechnic", year: "2025" },
  { icon: "award", title: "Jeffrey Cheah ACE Scholarship", org: "Sunway University", year: "2024" },
  { icon: "award", title: "Jeffrey Cheah Entrance Scholarship", org: "Sunway College", year: "2023" },
  { icon: "star", title: "Academic Excellence Principal Award", org: "CBCLC Learning Centre · IGCSE 7A* 2A", year: "2022" },
];

export const certifications = [
  { code: "AZ-900", name: "Azure Fundamentals", issuer: "microsoft" },
  { code: "AI-900", name: "Azure AI Fundamentals", issuer: "microsoft" },
  { code: "DP-900", name: "Azure Data Fundamentals", issuer: "microsoft" },
  { code: "SC-900", name: "Azure Security Fundamentals", issuer: "microsoft" },
  { code: "CCNA", name: "Introduction to Networks", issuer: "cisco" },
];

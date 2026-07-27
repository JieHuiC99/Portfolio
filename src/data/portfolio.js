export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  name: "Chen Jie Hui",
  title: "Computer Science Student · Front-End Developer · EY Digital Engineering Intern",
  blurb:
    "I build practical, people-first software — from a hackathon-winning sustainability pitch to enterprise web components at EY. Currently leading Sunway Tech Club and looking for my next opportunity to grow as a software engineer.",
  photo: "/images/Profile.jpg",
  resumeUrl: "/Chen_Jie_Hui_Resume.pdf",
  location: "Puchong, Selangor, Malaysia",
};

export const socials = {
  email: "chenjiehui99@gmail.com",
  linkedin: "https://www.linkedin.com/in/jie-hui-chen-8b51132b0/",
  github: "https://github.com/JieHuiC99",
};

export const about = {
  paragraph:
    "Third-year Computer Science student at Sunway University with hands-on experience across internship, hackathon, and university-leadership settings. I recently completed a Digital Engineering internship at EY, where I built and optimized web components on Sitecore CMS and evaluated API performance under high-load scenarios. Alongside my studies, I lead Sunway Tech Club as President, having previously served as its Secretary — organizing flagship events and forging industry partnerships. I'm passionate about front-end engineering and building practical technology solutions in collaborative, cross-functional teams.",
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
    role: "Technology Consultant — Digital Engineer (Intern)",
    org: "EY",
    date: "Jan 2026 – Apr 2026",
    icon: "briefcase",
    description:
      "Developed and optimized web components using Sitecore CMS, HTML, CSS, and JSON. Improved site performance through asset optimization and minification workflows, evaluated API performance under high-load scenarios, and collaborated in Agile consulting teams to deliver client-aligned solutions.",
    image: null,
  },
  {
    id: "president-stc",
    role: "President, Sunway Tech Club",
    org: "Sunway University",
    date: "Apr 2026 – Present",
    icon: "users",
    description:
      "Spearheading club strategy and partnerships, positioning Sunway Tech Club as a leading student tech community through flagship events and industry collaborations. Previously served as Secretary (Apr 2025 – Mar 2026), managing communications with industry partners and coordinating event logistics.",
    image: "/images/STC_Secretary.png",
  },
  {
    id: "susthack",
    role: "Winner, SustHack Hackathon",
    org: "with Singapore Polytechnic",
    date: "Apr 2025",
    icon: "trophy",
    description:
      "Developed EcoHome, a solar-powered net-zero housing solution aligned with SDG 7, engaging industry stakeholders and collaborating on pitching with Singapore Polytechnic.",
    image: "/images/SustHack Winner.png",
  },
  {
    id: "beijing",
    role: "Beijing Mobility Programme: AI Short Course",
    org: "North China University of Technology, Beijing",
    date: "Aug 2025 – Sep 2025",
    icon: "graduation",
    description:
      "Completed 80 hours of lectures and practicals in Database Fundamentals and Machine Learning, with industry exposure through visits to Ant Group and iFLYTEK.",
    image: "/images/NCUT.jpeg",
  },
  {
    id: "susc",
    role: "External Relations Executive, Student Council",
    org: "Sunway University",
    date: "Oct 2024 – Aug 2025",
    icon: "handshake",
    description:
      "Secured sponsors and vendors for Battle of the Brains and Sunway Global Fair. Led Rumah Terbuka Sunway and supported vendor operations at SunFest.",
    image: "/images/SUSC.jpeg",
  },
  {
    id: "cwb",
    role: "Mentee, Code; Without Barriers",
    org: "Mentorship Programme",
    date: "May 2025 – Jun 2025",
    icon: "team",
    description:
      "Attended remote mentoring sessions, career talks, and workshops led by Microsoft professionals, focused on diversity and growth in the tech industry.",
    image: "/images/CodeWithoutBarriers.png",
  },
];

export const projects = [
  {
    title: "Portfolio Website",
    img: "/images/Portfolio.png",
    desc: "This site — a personal portfolio built with React, Tailwind CSS, and Framer Motion to showcase experience and projects.",
    github: "https://github.com/JieHuiC99/Portfolio",
    demo: "https://chenjiehui-portfolio.vercel.app/",
    category: "React",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Talent Acquisition Resume Platform",
    img: "/images/TopCruit.png",
    desc: "An AI-powered talent acquisition platform built at HackAttack Hackathon to filter resumes and rank candidates efficiently, with a Node.js and JSON-based backend for user authentication.",
    github: "https://github.com/JieHuiC99/TopCruit",
    category: "JavaScript",
    tags: ["JavaScript", "Node.js", "HTML/CSS"],
  },
  {
    title: "NutriCycle: Food Donation Prototype",
    img: "/images/NutriCycle.png",
    desc: "A Scala OOP-based food donation system with FXML interface, enabling meal tracking, rewards, and reports aligned with SDG 2: Zero Hunger.",
    github: "https://github.com/JieHuiC99/OOP-Scala-Final-Project",
    category: "Scala",
    tags: ["Scala", "OOP", "FXML"],
  },
  {
    title: "Bird-Themed Electron Timer App",
    img: "/images/Timer.png",
    desc: "A bird-themed timer desktop app built with Electron, Node.js, HTML, CSS, and JSON for state management.",
    github: "https://github.com/JieHuiC99/Bird-Themed-Timer",
    category: "Electron",
    tags: ["Electron", "Node.js"],
  },
  {
    title: "CTTech: Tech E-Commerce Website",
    img: "/images/CTTech.png",
    desc: "A responsive homepage for a tech accessories e-commerce site using HTML, CSS, and JavaScript.",
    github: "https://github.com/JieHuiC99/CTTech-E-Commerce-Website",
    category: "JavaScript",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "EduHub: Classroom Management System",
    img: "/images/EduHub.png",
    desc: "A classroom management system for attendance and timetables built in Python with a responsive web interface.",
    github: "https://github.com/JieHuiC99/EduHub-Classroom-Management-System",
    category: "Python",
    tags: ["Python"],
  },
  {
    title: "Pokémon Ga Ole: Console Battle Game",
    img: "/images/Pokemon.png",
    desc: "A console-based Pokémon battle game built with Java and OOP principles, implementing Pokémon classes, abilities, and combat logic.",
    github: "https://github.com/JieHuiC99/Pokemon-Ga-Ole",
    category: "Java",
    tags: ["Java", "OOP"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Figma"],
  },
  {
    title: "Languages & Backend",
    skills: ["Node.js", "Java", "Python", "MySQL"],
  },
  {
    title: "Tools & Productivity",
    skills: ["GitHub", "Microsoft Word", "PowerPoint", "Excel"],
  },
];

export const certifications = [
  { code: "AZ-900", name: "Azure Fundamentals" },
  { code: "AI-900", name: "Azure AI Fundamentals" },
  { code: "DP-900", name: "Azure Data Fundamentals" },
  { code: "SC-900", name: "Azure Security Fundamentals" },
];

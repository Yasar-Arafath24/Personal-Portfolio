export const personalInfo = {
  name: "Yaser Arafath",
  title: "Full Stack Developer",
  tagline:
    "Computer Science & Business Systems student passionate about Full Stack Development, AI, Cloud Computing, and building impactful software products.",
  email: "yaseregspec@gmail.com",
  github: "https://github.com/Yasar-Arafath24",
  linkedin: "https://linkedin.com/in/yaser-arafath",
  location: "India",
  resumeUrl: "/resume.pdf",
};

export const aboutInfo = {
  description: [
    "I'm a passionate Computer Science & Business Systems student with a deep interest in building full-stack web applications, exploring AI/ML solutions, and leveraging cloud technologies.",
    "I love transforming complex problems into elegant, user-friendly software solutions. My journey in tech is driven by curiosity and a commitment to continuous learning.",
    "When I'm not coding, I enjoy exploring emerging tech trends, contributing to open-source, and collaborating with like-minded developers.",
  ],
  stats: [
    { label: "Projects Built", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Certifications", value: "5+" },
    { label: "GitHub Repos", value: "20+" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "Python", level: 82 },
      { name: "REST APIs", level: 85 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Tools & Cloud",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Firebase", level: 72 },
      { name: "Docker (Basics)", level: 60 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 80 },
    ],
  },
  {
    category: "AI / Data",
    items: [
      { name: "Machine Learning", level: 65 },
      { name: "TensorFlow (Basics)", level: 55 },
      { name: "Data Analysis", level: 70 },
      { name: "Pandas / NumPy", level: 68 },
      { name: "Prompt Engineering", level: 80 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Full Stack E-Commerce Platform",
    description:
      "A complete e-commerce solution with authentication, product management, cart, payments integration, and admin dashboard built with MERN stack.",
    tags: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: true,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 2,
    title: "AI Chat Application",
    description:
      "A real-time AI-powered chat app integrating OpenAI GPT API with user authentication, chat history, and a sleek dark-mode UI.",
    tags: ["React", "OpenAI API", "Firebase", "Tailwind"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: true,
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    title: "Task Management Dashboard",
    description:
      "A feature-rich task management app with drag-and-drop, filters, notifications, and team collaboration features.",
    tags: ["React", "TypeScript", "Zustand", "Supabase"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: true,
    gradient: "from-green-500 to-teal-600",
  },
  {
    id: 4,
    title: "Weather Forecast App",
    description:
      "A beautiful weather application with real-time data, 7-day forecasts, geolocation, and animated weather icons.",
    tags: ["React", "OpenWeather API", "CSS Animations"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: false,
    gradient: "from-orange-500 to-yellow-600",
  },
  {
    id: 5,
    title: "Portfolio Website",
    description:
      "This very portfolio! Built with React, Vite, Tailwind CSS, and Framer Motion to showcase my work and skills.",
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: false,
    gradient: "from-red-500 to-pink-500",
  },
  {
    id: 6,
    title: "Blog CMS Platform",
    description:
      "A content management system with a rich text editor, SEO tools, markdown support, and a public blog frontend.",
    tags: ["Next.js", "MongoDB", "Tailwind", "Cloudinary"],
    github: "https://github.com/Yasar-Arafath24",
    demo: "#",
    featured: false,
    gradient: "from-indigo-500 to-purple-600",
  },
];

export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science & Business Systems",
    institution: "Sri Eshwar College of Engineering",
    duration: "2022 – 2026",
    location: "Coimbatore, Tamil Nadu",
    grade: "CGPA: 7.8 / 10",
    highlights: [
      "Specialization in Full Stack Development & AI",
      "Active member of the Coding Club",
      "Won inter-college hackathon 2024",
    ],
  },
  {
    id: 2,
    degree: "Higher Secondary (12th Grade – Science)",
    institution: "Government Higher Secondary School",
    duration: "2020 – 2022",
    location: "Tamil Nadu",
    grade: "Percentage: 82%",
    highlights: [
      "Computer Science elective with distinction",
      "School Topper in Mathematics",
    ],
  },
];

export const certifications = [
  {
    id: 1,
    title: "The Complete JavaScript Course 2024",
    issuer: "Udemy",
    date: "2024",
    credentialUrl: "#",
    gradient: "from-yellow-400 to-orange-500",
    icon: "🏆",
  },
  {
    id: 2,
    title: "React - The Complete Guide",
    issuer: "Udemy",
    date: "2024",
    credentialUrl: "#",
    gradient: "from-cyan-400 to-blue-500",
    icon: "⚛️",
  },
  {
    id: 3,
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialUrl: "#",
    gradient: "from-orange-400 to-red-500",
    icon: "☁️",
  },
  {
    id: 4,
    title: "Python for Data Science",
    issuer: "Coursera",
    date: "2023",
    credentialUrl: "#",
    gradient: "from-blue-400 to-indigo-500",
    icon: "🐍",
  },
  {
    id: 5,
    title: "Full Stack Web Development",
    issuer: "freeCodeCamp",
    date: "2023",
    credentialUrl: "#",
    gradient: "from-green-400 to-teal-500",
    icon: "🌐",
  },
];

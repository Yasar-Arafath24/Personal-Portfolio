import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SpotlightCard from "../components/SpotlightCard";

const skills = [
  {
    category: "Languages",
    icon: Code2,
    accent: "from-[#88dcfb] to-[#c8b6ff]",
    technologies: ["Python", "JavaScript", "TypeScript", "PHP"],
  },
  {
    category: "Frameworks & Libraries",
    icon: Layers,
    accent: "from-[#c8b6ff] to-[#f7a8c4]",
    technologies: [
      "React.js",
      "Vue.js",
      "Vite",
      "Node.js",
      "Laravel",
      "Django",
      "Flask",
      "FastAPI",
      "MERN Stack",
    ],
  },
  {
    category: "Databases",
    icon: Database,
    accent: "from-[#88dcfb] to-[#a3e6ff]",
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    category: "Data Science & AI",
    icon: BrainCircuit,
    accent: "from-[#f7a8c4] to-[#c8b6ff]",
    technologies: [
      "Prophet",
      "Scikit-learn",
      "SQLAlchemy",
      "APScheduler",
      "Streamlit",
      "ReportLab",
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    accent: "from-[#88dcfb] to-[#f7a8c4]",
    technologies: [
      "Render",
      "Vercel",
      "AWS Fundamentals",
      "Docker",
      "CI/CD Pipelines",
    ],
  },
  {
    category: "QA, SEO & Tools",
    icon: ShieldCheck,
    accent: "from-[#c8b6ff] to-[#88dcfb]",
    technologies: [
      "QA Testing",
      "Usability Testing",
      "SEO",
      "Postman",
      "Swagger UI",
    ],
  },
  {
    category: "Version Control & Agile",
    icon: GitBranch,
    accent: "from-[#f7a8c4] to-[#ffd2e2]",
    technologies: ["Git", "GitHub", "Agile Sprints", "SaaS Lifecycle"],
  },
  {
    category: "Soft Skills",
    icon: Users,
    accent: "from-[#88dcfb] via-[#c8b6ff] to-[#f7a8c4]",
    technologies: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Adaptability",
      "Time Management",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          watermark="SKILLS"
          title="TECHNOLOGIES I USE"
          subtitle="Full-stack engineering, backend frameworks, AI forecasting, QA validation, and product growth fundamentals."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="group h-full p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#e5dcff] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-[#c8b6ff]/50 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(200,182,255,0.3)]">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-heading text-sm font-semibold leading-snug tracking-wide text-white">
                      {skill.category}
                    </h3>
                  </div>

                  {/* Subtle gradient divider line */}
                  <div
                    className={`mb-4 h-px w-full bg-gradient-to-r ${skill.accent} opacity-25 transition-opacity duration-300 group-hover:opacity-65`}
                  />

                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="skill-pill px-3 py-1 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

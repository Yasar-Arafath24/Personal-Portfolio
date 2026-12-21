import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CarFront,
  ChevronRight,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionTitle from "../components/SectionTitle";
import SpotlightCard from "../components/SpotlightCard";

const projects = [
  {
    title: "CodeMetric AI",
    tag: "SaaS · AI Analytics",
    icon: Activity,
    description:
      "A deployed developer-productivity SaaS that tracks repository health, commit frequency, and contribution metrics across GitHub repositories. An SQLAlchemy and APScheduler pipeline calculates a weighted Developer Productivity Index, while AI-driven analytics flag bottlenecks and trend anomalies. API responses stayed under two seconds in test load.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "React",
      "SQLAlchemy",
      "APScheduler",
      "Render",
    ],
    liveLink: "https://codemetric-ai-4.onrender.com/",
    accentBg:
      "radial-gradient(circle at 22% 28%, rgba(136,220,251,0.34), transparent 55%), radial-gradient(circle at 80% 72%, rgba(200,182,255,0.28), transparent 55%)",
    barWidths: ["82%", "64%", "91%", "58%", "74%"],
    accentColor: "#88dcfb",
  },
  {
    title: "RetailIQ",
    tag: "AI · Forecasting BI",
    icon: BarChart3,
    description:
      "An AI-powered inventory forecasting and business intelligence system. Prophet time-series forecasts and Scikit-learn classification generate 14-day demand predictions with configurable confidence intervals. Automated purchase-order workflows reduced simulated overstock by 30%, while PDF reports and email alerts surface low-stock items.",
    technologies: [
      "Python",
      "Streamlit",
      "Prophet",
      "Scikit-learn",
      "ReportLab",
      "Email Alerts",
    ],
    liveLink: "https://retailiq-yasararafath.streamlit.app/",
    accentBg:
      "radial-gradient(circle at 28% 72%, rgba(200,182,255,0.36), transparent 55%), radial-gradient(circle at 82% 24%, rgba(247,168,196,0.3), transparent 55%)",
    barWidths: ["46%", "70%", "60%", "88%", "95%"],
    accentColor: "#c8b6ff",
  },
  {
    title: "Passa Taxi Admin Dashboard",
    tag: "Internship Project · Live Platform",
    icon: CarFront,
    description:
      "A real-time administration dashboard built as part of the Veyro Tech internship. It supports driver management, trip tracking, and booking analytics, with Firebase role-based access control protecting sensitive admin features and Firestore listeners powering live booking feeds.",
    technologies: [
      "Vue.js",
      "TypeScript",
      "Vite",
      "Firebase Auth",
      "Firestore",
    ],
    liveLink: "https://passa-taxi-website.web.app/",
    accentBg:
      "radial-gradient(circle at 75% 28%, rgba(247,168,196,0.32), transparent 55%), radial-gradient(circle at 22% 76%, rgba(136,220,251,0.26), transparent 55%)",
    barWidths: ["68%", "90%", "76%", "62%", "84%"],
    accentColor: "#f7a8c4",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          watermark="PORTFOLIO"
          title="FEATURED PROJECTS"
          subtitle="Production SaaS products, AI forecasting systems, and real-time operational dashboards."
        />

        <div className="grid gap-7 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1.5">
                  {/* Sleek Abstract Dark UI Preview Thumbnail (matching reference portfolio cards) */}
                  <div
                    className="relative flex h-44 flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#0d0a15] p-5"
                    style={{ backgroundImage: project.accentBg }}
                  >
                    {/* Faint mini grid */}
                    <div className="bg-grid-overlay pointer-events-none absolute inset-0 opacity-60" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090710]/70 px-3 py-1 text-[11px] font-medium tracking-wide text-[#eae3f5] backdrop-blur-md">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: project.accentColor,
                            boxShadow: `0 0 8px ${project.accentColor}`,
                          }}
                        />
                        {project.tag}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#090710]/65 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Icon size={17} style={{ color: project.accentColor }} />
                      </span>
                    </div>

                    {/* Stylized animated mini dashboard bars */}
                    <div className="relative z-10 flex h-16 items-end gap-2 rounded-xl border border-white/10 bg-[#07060a]/60 p-3 backdrop-blur-md">
                      {project.barWidths.map((h, i) => (
                        <motion.span
                          key={i}
                          initial={{ scaleY: 0.35, opacity: 0.5 }}
                          whileInView={{ scaleY: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.7,
                            delay: 0.2 + i * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="block flex-1 origin-bottom rounded-t-md opacity-80 transition-all duration-300 group-hover:opacity-100"
                          style={{
                            height: h,
                            minHeight: "10px",
                            background: `linear-gradient(180deg, ${project.accentColor}, rgba(255,255,255,0.08))`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#ffd8e6]">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-[13.5px] leading-6 text-[#b3a8c4]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="skill-pill px-2.5 py-1 text-[11px] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.liveLink && (
                      <div className="mt-6 border-t border-white/[0.07] pt-5">
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-glass group/btn w-full py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
                        >
                          <span>View Live Project</span>
                          <ArrowUpRight
                            size={15}
                            className="text-[#c8b6ff] transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>

        {/* Centered Reference-Style Outlined Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://github.com/Yasar-Arafath24"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-glass group px-7 py-3 text-sm"
          >
            <FaGithub size={16} className="text-[#c8b6ff]" />
            <span>Explore More on GitHub</span>
            <ChevronRight
              size={15}
              className="text-[#f7a8c4] transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

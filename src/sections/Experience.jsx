import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ChevronDown,
  Code2,
  Layers,
  MapPin,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const experiences = [
  {
    id: "infygrid",
    role: "Software Developer Intern",
    company: "InfyGrid Solutions",
    badge: "Recent · 15-Day Internship",
    location: "SaaS & Web Product Team",
    period: "November 2026",
    overview:
      "Completed a 15-day Software Development Internship at InfyGrid Solutions, where I gained practical exposure to full-stack web development, product development, quality assurance, and search engine optimization. During this internship, I started learning PHP and Laravel from the fundamentals and progressively developed a strong foundation in the technology stack through hands-on implementation and real-world project work.",
    highlights: [
      {
        title: "PHP & Laravel Development",
        description:
          "Started learning PHP and Laravel from scratch, strengthening my understanding of backend development, application structure, routing, database connectivity, and core development concepts through practical implementation.",
        icon: Code2,
      },
      {
        title: "SaaS Product Development",
        description:
          "Contributed to building InfyGrid's own SaaS product, gaining hands-on experience in developing a real-world software product and understanding the development lifecycle.",
        icon: Layers,
      },
      {
        title: "Quality Assurance (QA) Testing",
        description:
          "Performed functional and usability testing across various mobile applications and web applications to identify issues, validate application behaviour, and improve overall product quality.",
        icon: ShieldCheck,
      },
      {
        title: "Search Engine Optimization (SEO)",
        description:
          "Regularly performed SEO activities to improve the online visibility, search performance, and discoverability of InfyGrid products.",
        icon: Search,
      },
      {
        title: "Practical Learning",
        description:
          "Applied newly acquired technical knowledge to development tasks, strengthened problem-solving abilities, and gained exposure to professional software development workflows.",
        icon: Rocket,
      },
    ],
    takeaway:
      "This internship helped me transition from learning technology concepts to applying them in practical development scenarios. It strengthened my foundation in PHP and Laravel, introduced me to SaaS product development, and provided valuable experience in QA testing and SEO.",
    technologies: [
      "PHP",
      "Laravel",
      "SaaS Development",
      "QA Testing",
      "SEO",
      "Web & Mobile Testing",
      "Routing & DB",
    ],
  },
  {
    id: "veyro",
    role: "Full-Stack Developer Intern",
    company: "Veyro Tech Gothenburg",
    badge: "6-Month Internship",
    location: "Remote, Sweden",
    period: "February 2026 – July 2026",
    overview:
      "Engineered customer-facing and administrative modules for Passa Taxi, a live taxi-booking platform, collaborating in a four-person remote agile engineering team across three early-delivered feature sprints.",
    highlights: [
      {
        title: "End-to-End Platform Delivery",
        description:
          "Built customer-facing and admin modules from the ground up for Passa Taxi, a live taxi-booking platform.",
        icon: Layers,
      },
      {
        title: "Reusable UI Architecture",
        description:
          "Created 15+ reusable Vue.js and TypeScript UI components, improving estimated re-render time by approximately 35%.",
        icon: Zap,
      },
      {
        title: "Firebase Real-Time Integration",
        description:
          "Integrated Firebase Authentication, Firestore, and Cloud Storage for real-time bookings, role-based access, and media handling.",
        icon: ShieldCheck,
      },
      {
        title: "Agile Team Velocity",
        description:
          "Delivered three feature sprints ahead of schedule as part of a four-person remote team, and documented reusable components for developer onboarding.",
        icon: Rocket,
      },
    ],
    takeaway:
      "Sharpened production TypeScript, component architecture, real-time cloud backend integration, and international remote agile collaboration skills.",
    technologies: ["Vue.js", "TypeScript", "Vite", "Firebase", "Agile"],
  },
];

const Experience = () => {
  const [activeId, setActiveId] = useState("infygrid");

  const toggleItem = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="relative z-10 px-4 py-20 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          watermark="EXPERIENCE"
          title="CAREER & INTERNSHIPS"
          subtitle="Click any role below to expand full responsibilities, impact, and key takeaways."
        />

        {/* Reference-inspired Interactive Accordion Stack where active item glows with the signature pastel aurora gradient */}
        <div className="flex flex-col gap-4">
          {experiences.map((item, idx) => {
            const isOpen = activeId === item.id;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-white/30 shadow-[0_20px_60px_rgba(200,182,255,0.22),0_0_40px_rgba(247,168,196,0.16)]"
                    : "border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-[#c8b6ff]/40 hover:bg-white/[0.05]"
                }`}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-all duration-300 sm:gap-4 sm:px-8 sm:py-6 ${
                    isOpen ? "aurora-bg text-[#0c0a14]" : "text-white"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-4 sm:items-center">
                    <motion.span
                      animate={{ rotate: isOpen ? 0 : 0, scale: isOpen ? 1.05 : 1 }}
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 sm:mt-0 ${
                        isOpen
                          ? "bg-[#0c0a14]/15 text-[#0c0a14] shadow-inner"
                          : "border border-white/12 bg-white/[0.04] text-[#c8b6ff] group-hover:border-[#f7a8c4]/45 group-hover:text-white group-hover:shadow-[0_0_18px_rgba(200,182,255,0.28)]"
                      }`}
                    >
                      <Briefcase size={19} />
                    </motion.span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-heading text-lg font-bold tracking-tight sm:text-xl">
                          {item.role}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                            isOpen
                              ? "bg-[#0c0a14]/12 text-[#0c0a14]"
                              : "border border-[#f7a8c4]/30 bg-[#f7a8c4]/10 text-[#ffd2e2]"
                          }`}
                        >
                          {idx === 0 && <Sparkles size={11} />}
                          {item.badge}
                        </span>
                      </div>

                      <div
                        className={`mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium sm:text-sm ${
                          isOpen ? "text-[#1a1526]/85" : "text-[#b0a6c0]"
                        }`}
                      >
                        <span className="font-semibold">{item.company}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={13} />
                          {item.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#0c0a14]/20 bg-[#0c0a14]/10 text-[#0c0a14]"
                        : "border-white/15 bg-white/[0.04] text-[#cfc6dd] group-hover:border-white/35 group-hover:text-white"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                {/* Accordion Expanded Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-white/10 bg-[#0d0b14]/92 backdrop-blur-2xl"
                    >
                      <div className="px-4 py-5 sm:px-8 sm:py-8">
                        {/* Overview */}
                        <p className="text-sm leading-7 text-[#cec5dc] sm:text-[15px]">
                          {item.overview}
                        </p>

                        {/* Structured Highlight Cards with Animated Icons */}
                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                          {item.highlights.map((highlight, hIdx) => {
                            const Icon = highlight.icon;
                            const isLastOdd =
                              item.highlights.length % 2 === 1 &&
                              hIdx === item.highlights.length - 1;
                            return (
                              <motion.div
                                key={highlight.title}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.38,
                                  delay: 0.06 + hIdx * 0.05,
                                }}
                                className={`group/card rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition-all duration-300 hover:border-[#c8b6ff]/40 hover:bg-white/[0.045] hover:shadow-[0_10px_28px_rgba(200,182,255,0.1)] ${
                                  isLastOdd ? "sm:col-span-2" : ""
                                }`}
                              >
                                <div className="flex items-start gap-3.5">
                                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c8b6ff]/25 bg-gradient-to-br from-[#88dcfb]/14 via-[#c8b6ff]/14 to-[#f7a8c4]/14 text-[#e9ddff] transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3">
                                    <Icon size={17} />
                                  </span>
                                  <div>
                                    <h4 className="font-heading text-sm font-semibold text-white">
                                      {highlight.title}
                                    </h4>
                                    <p className="mt-1.5 text-[13px] leading-6 text-[#b2a7c3]">
                                      {highlight.description}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>

                        {/* Key Takeaway Callout */}
                        <div className="mt-6 rounded-xl border border-[#88dcfb]/20 bg-gradient-to-r from-[#88dcfb]/[0.06] via-[#c8b6ff]/[0.06] to-[#f7a8c4]/[0.06] px-5 py-4">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ffd2e2]">
                            Key Outcome
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-6 text-[#d8d0e4]">
                            {item.takeaway}
                          </p>
                        </div>

                        {/* Tech Chips */}
                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="skill-pill px-3.5 py-1.5 text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { AnimatedCounter } from "../components/Effects";

const stats = [
  {
    value: 2,
    suffix: "",
    label: "Internships Completed",
    detail: "Global remote & SaaS product teams",
  },
  {
    value: 8.4,
    suffix: "",
    label: "Current CGPA",
    detail: "B.Tech CSE & Business Systems",
  },
  {
    value: 15,
    suffix: "+",
    label: "UI Components Built",
    detail: "Reusable modular Vue & React kits",
  },
  {
    value: 5,
    suffix: "+",
    label: "Certifications",
    detail: "Cloud, Web, Networking & Python",
  },
];

const About = () => {
  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-8 sm:py-32">
      <div className="relative mx-auto max-w-5xl">
        {/* Soft ambient radial aura behind centered bio (GPU-friendly gradient) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[22rem] w-full max-w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-22"
          style={{
            background:
              "radial-gradient(circle, rgba(200,182,255,0.48) 0%, rgba(247,168,196,0.28) 40%, rgba(136,220,251,0.12) 68%, transparent 78%)",
          }}
        />

        <SectionTitle watermark="ABOUT ME" title="WHO AM I?" />

        {/* Centered Editorial Bio matching reference UI */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-base leading-8 text-[#c9c0d8] sm:text-[17px]">
            I&apos;m <span className="font-semibold text-white">Yasar Arafath</span>,
            a Computer Science Engineering &amp; Business Systems undergraduate and
            software developer focused on{" "}
            <span className="text-[#d7f1ff]">SaaS products</span>,{" "}
            <span className="text-[#e1d6ff]">automated data pipelines</span>, and{" "}
            <span className="text-[#ffd2e2]">AI-driven analytics</span>. I build
            scalable backend services with FastAPI, PHP, Laravel, and Firebase,
            paired with sleek, modular React and Vue interfaces.
          </p>
          <p className="mt-5 text-sm leading-7 text-[#a69cb8] sm:text-[15px]">
            I love bridging engineering with business impact—translating ideas into
            reliable APIs, well-tested applications, SEO-optimized products, and
            intuitive user experiences.
          </p>
        </motion.div>

        {/* Clean 4-Column Stat Strip (direct reference match) */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.08] pt-12 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col items-center text-center"
            >
              <span className="font-heading aurora-text text-4xl font-bold tracking-tight transition-transform duration-300 group-hover:scale-105 sm:text-[2.75rem]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-2 text-sm font-semibold text-white">
                {stat.label}
              </span>
              <span className="mt-1 max-w-[11rem] text-xs leading-5 text-[#988ead]">
                {stat.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

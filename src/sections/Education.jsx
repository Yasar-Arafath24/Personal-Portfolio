import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SpotlightCard from "../components/SpotlightCard";

const educationData = [
  {
    institution: "EGS Pillay Engineering College",
    location: "Nagapattinam, India",
    degree: "B.Tech in Computer Science Engineering & Business Systems",
    detail: "CGPA: 8.4",
    year: "Sep 2024 – Present",
    current: true,
  },
  {
    institution: "Government Higher Secondary School",
    location: "Thittacheri, India",
    degree: "Higher Secondary Certificate (HSC)",
    detail: "Score: 71%",
    year: "Jun 2023 – Mar 2024",
    current: false,
  },
  {
    institution: "Cauvery Public School",
    location: "Karaikal, India",
    degree: "Secondary School Leaving Certificate (CBSE)",
    detail: "Score: 68%",
    year: "Jun 2022 – Mar 2023",
    current: false,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative z-10 px-4 py-20 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle watermark="EDUCATION" title="ACADEMIC JOURNEY" />

        <div className="relative pl-12 sm:pl-16">
          {/* Glowing vertical aurora timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#88dcfb] via-[#c8b6ff]/70 to-[#f7a8c4]/25 sm:left-5"
          />

          <div className="flex flex-col gap-5 sm:gap-6">
            {educationData.map((item, idx) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Glowing Concentric Node centered exactly on vertical spine */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[47px] top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 bg-[#07060a] sm:-left-[63px] sm:top-7 sm:h-10 sm:w-10 ${
                    item.current
                      ? "border-[#88dcfb] text-[#88dcfb] shadow-[0_0_22px_rgba(136,220,251,0.55)]"
                      : "border-[#c8b6ff]/60 text-[#c8b6ff] shadow-[0_0_16px_rgba(200,182,255,0.3)]"
                  }`}
                >
                  <GraduationCap size={16} />
                </span>

                <SpotlightCard className="p-5 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white sm:text-xl">
                        {item.institution}
                      </h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#a99fb9]">
                        <MapPin size={14} className="text-[#c8b6ff]" />
                        {item.location}
                      </p>
                      <p className="mt-3 text-sm font-medium text-[#e1daec] sm:text-[15px]">
                        {item.degree}
                      </p>
                      {item.detail && (
                        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#c8b6ff]/25 bg-[#c8b6ff]/10 px-3 py-1 text-xs font-semibold text-[#e6dcff]">
                          <Award size={12} />
                          {item.detail}
                        </p>
                      )}
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#d7f1ff]">
                      <Calendar size={12} className="text-[#88dcfb]" />
                      {item.year}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

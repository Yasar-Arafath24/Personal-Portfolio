import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const SectionTitle = ({ watermark, title, subtitle, align = "center" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const driftX = useTransform(smoothScroll, [0, 1], [-24, 24]);

  return (
    <div
      ref={ref}
      className={`relative mb-10 flex w-full flex-col overflow-hidden px-1 pt-4 sm:mb-14 sm:pt-6 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {/* Large hollow watermark behind heading (signature reference UI motif) */}
      <motion.span
        aria-hidden="true"
        style={{ x: driftX }}
        className="font-display outline-watermark pointer-events-none absolute top-0 select-none text-[clamp(2.35rem,10.5vw,7.2rem)] uppercase leading-none tracking-[0.06em] will-change-transform"
      >
        {watermark}
      </motion.span>

      {/* Crisp wide-tracked foreground title */}
      <motion.h2
        initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading section-heading-glow relative z-10 text-xl font-semibold uppercase tracking-[0.18em] text-[#f5eff9] sm:text-3xl sm:tracking-[0.26em] md:text-[2.15rem]"
      >
        <span className="bg-gradient-to-r from-[#d7f1ff] via-[#f7f2ff] to-[#ffd2e2] bg-clip-text text-transparent">
          {title}
        </span>
      </motion.h2>

      {/* Subtle aurora hairline accent */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="aurora-bg relative z-10 mt-4 h-[2px] w-20 origin-center rounded-full opacity-75"
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="relative z-10 mt-4 max-w-2xl text-sm leading-relaxed text-[#b9afc7] sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  Phone,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import portrait from "../assets/images/yasar-cutout.png";
import resume from "../resume/Yasar_Arafath_Resume_2.docx?url";
import { MagneticButton } from "../components/Effects";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Yasar-Arafath24",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yasar-arafath-365490333/",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Gmail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=yaseregspec@gmail.com",
    icon: Mail,
    external: true,
  },
  {
    label: "Phone",
    href: "tel:+916385748590",
    icon: Phone,
    external: false,
  },
];

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const nameY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const roleY = useTransform(smoothProgress, [0, 1], [0, 108]);
  const fadeOut = useTransform(smoothProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 pb-12 pt-24 sm:px-8 sm:pt-28"
    >
      {/* Left Vertical Social Rail (matching reference UI) */}
      <motion.aside
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        aria-label="Social profiles"
        className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex lg:left-7"
      >
        <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/25 to-white/10" />
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              whileHover={{ scale: 1.2, x: 3 }}
              whileTap={{ scale: 0.92 }}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0d0b14]/70 text-[#b8afc6] backdrop-blur-md transition-colors hover:border-[#f7a8c4]/60 hover:text-white hover:shadow-[0_0_18px_rgba(247,168,196,0.45)]"
            >
              <Icon size={15} />
              <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-md border border-white/15 bg-[#120f1c]/95 px-2.5 py-1 text-[11px] font-medium tracking-wider text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1">
                {item.label}
              </span>
            </motion.a>
          );
        })}
        <div className="h-12 w-px bg-gradient-to-t from-transparent via-white/25 to-white/10" />
      </motion.aside>

      {/* Main Centered Composition */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center"
      >
        {/* Ambient Studio Aura Behind Cutout Portrait */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1], opacity: [0.38, 0.54, 0.38] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-[16%] h-[26rem] w-[26rem] rounded-full blur-[120px] sm:h-[34rem] sm:w-[34rem] lg:h-[40rem] lg:w-[40rem]"
          style={{
            background:
              "radial-gradient(circle, rgba(200,182,255,0.65) 0%, rgba(247,168,196,0.38) 45%, rgba(136,220,251,0.16) 75%, transparent 100%)",
          }}
        />

        {/* Giant Hollow Outlined Role Behind Everything */}
        <motion.div
          style={{ y: roleY }}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display outline-watermark-strong pointer-events-none absolute top-[4%] z-0 select-none text-center text-[clamp(3.2rem,12.5vw,9.4rem)] uppercase leading-[0.88] tracking-[0.03em] sm:top-[2%]"
        >
          <span className="block sm:whitespace-nowrap">FULL STACK DEV</span>
        </motion.div>

        {/* Intro Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="font-heading relative z-20 mb-2 mt-6 text-xs font-medium uppercase tracking-[0.42em] sm:mt-8 sm:text-sm md:text-[15px]"
        >
          <span className="aurora-text">Hi, my name is</span>
        </motion.p>

        {/* Giant Bold Name + Overlapping Transparent Cutout Portrait */}
        <div className="relative flex w-full flex-col items-center justify-center">
          {/* Split Display Name Behind/Beside Cutout */}
          <motion.h1
            style={{ y: nameY }}
            initial={{ opacity: 0, y: 26, letterSpacing: "0.08em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.02em" }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-10 flex w-full select-none flex-wrap items-center justify-center gap-x-[clamp(1.2rem,16vw,17rem)] text-center text-[clamp(4.2rem,13.5vw,10.5rem)] uppercase leading-[0.88] text-[#f5f2f8] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          >
            <span className="transition-transform duration-500 hover:scale-[1.03]">
              YASAR
            </span>
            <span className="transition-transform duration-500 hover:scale-[1.03]">
              ARAFATH
            </span>
          </motion.h1>

          {/* Transparent PNG Cutout Portrait Overlapping Center (responsive, capped at native 842x1264 so zero resolution loss) */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 45, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mt-[clamp(6.5rem,13vw,13.5rem)] flex w-full justify-center"
          >
            <div className="relative h-[clamp(30rem,84vh,78rem)] max-h-[1264px] w-auto max-w-[min(94vw,842px)] aspect-[842/1264]">
              {/* Subtle glowing orbit ring behind portrait shoulders */}
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute left-1/2 top-[38%] h-[17rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#c8b6ff]/20 sm:h-[22rem] sm:w-[22rem] lg:h-[27rem] lg:w-[27rem]"
              />
              <img
                src={portrait}
                width={842}
                height={1264}
                decoding="async"
                fetchPriority="high"
                alt="Portrait of Yasar Arafath"
                className="hero-portrait-mask relative z-10 h-full w-full select-none object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.8)] brightness-[0.98] contrast-[1.05] saturate-[0.96]"
                style={{ imageRendering: "auto" }}
                draggable="false"
              />
              {/* Bottom shadow blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#07060a] via-[#07060a]/70 to-transparent sm:h-36"
              />
            </div>

            {/* Flanking Buttons Matching Reference Layout */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="absolute left-[1%] top-[40%] z-30 hidden md:block lg:left-[3%] xl:left-[6%]"
            >
              <MagneticButton
                href="#projects"
                className="btn-outline-glass group px-5 py-2.5 text-sm"
              >
                <ChevronLeft
                  size={15}
                  className="text-[#88dcfb] transition-transform duration-300 group-hover:-translate-x-1"
                />
                <span>View Portfolio</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="absolute right-[1%] top-[40%] z-30 hidden md:block lg:right-[3%] xl:right-[6%]"
            >
              <MagneticButton
                href="#contact"
                className="btn-outline-glass group px-5 py-2.5 text-sm"
              >
                <span>Get in Touch</span>
                <ChevronRight
                  size={15}
                  className="text-[#f7a8c4] transition-transform duration-300 group-hover:translate-x-1"
                />
              </MagneticButton>
            </motion.div>

            {/* Decorative small glowing floating rings framing portrait */}
            <span
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute left-[12%] top-[58%] z-30 hidden h-5 w-5 rounded-full border-2 border-[#f7a8c4]/75 shadow-[0_0_16px_rgba(247,168,196,0.65)] sm:block"
            />
            <span
              aria-hidden="true"
              className="animate-float-reverse pointer-events-none absolute right-[12%] top-[50%] z-30 hidden h-7 w-7 rounded-full border-2 border-[#c8b6ff]/70 shadow-[0_0_20px_rgba(200,182,255,0.6)] sm:block"
            />
          </motion.div>
        </div>

        {/* Crisp Role Tagline & Mobile/Utility CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          className="relative z-30 -mt-6 flex flex-col items-center gap-5 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0d0b14]/75 px-4 py-1.5 text-xs font-medium tracking-wider text-[#cfc6dd] backdrop-blur-md sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>Full Stack Developer</span>
            <span className="text-white/25">·</span>
            <span className="text-[#d7f1ff]">AI &amp; SaaS</span>
            <span className="text-white/25">·</span>
            <span className="text-[#ffd2e2]">LLM &amp; LangGraph</span>
          </p>

          {/* Mobile Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:hidden">
            <a href="#projects" className="btn-outline-glass px-4 py-2.5 text-sm">
              <ChevronLeft size={14} className="text-[#88dcfb]" />
              View Portfolio
            </a>
            <a href="#contact" className="btn-aurora px-4 py-2.5 text-sm">
              Get in Touch
              <ChevronRight size={14} />
            </a>
          </div>

          {/* Subtle Resume Action */}
          <a
            href={resume}
            download="Yasar_Arafath_Resume2.docx"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#a79db8] transition hover:text-white"
          >
            <Download
              size={14}
              className="text-[#c8b6ff] transition-transform duration-300 group-hover:translate-y-0.5"
            />
            <span>Download Resume</span>
          </a>

          {/* Mobile Social Links */}
          <div className="flex items-center gap-3 md:hidden">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className="icon-tile h-9 w-9"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-[#9b90ad] transition hover:text-white sm:flex"
      >
        <div className="flex h-7 w-4 items-start justify-center rounded-full border border-white/25 p-1">
          <motion.span
            animate={{ y: [0, 9, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-gradient-to-b from-[#88dcfb] to-[#f7a8c4]"
          />
        </div>
      </motion.a>
    </section>
  );
};

export default Hero;

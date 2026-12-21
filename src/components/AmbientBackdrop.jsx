import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const floatingRings = [
  {
    top: "14%",
    left: "8%",
    size: "h-7 w-7",
    border: "border-[#f7a8c4]/70",
    glow: "shadow-[0_0_24px_rgba(247,168,196,0.55)]",
    anim: "animate-float-slow",
    inner: false,
  },
  {
    top: "20%",
    right: "11%",
    size: "h-12 w-12",
    border: "border-[#88dcfb]/60",
    glow: "shadow-[0_0_28px_rgba(136,220,251,0.45)]",
    anim: "animate-float-reverse",
    inner: true,
  },
  {
    top: "42%",
    left: "-12px",
    size: "h-10 w-10",
    border: "border-[#c8b6ff]/50",
    glow: "shadow-[0_0_22px_rgba(200,182,255,0.4)]",
    anim: "animate-float-slow",
    inner: false,
  },
  {
    top: "58%",
    right: "3%",
    size: "h-9 w-9",
    border: "border-[#f7a8c4]/55",
    glow: "shadow-[0_0_22px_rgba(247,168,196,0.42)]",
    anim: "animate-float-reverse",
    inner: false,
  },
  {
    top: "76%",
    left: "5%",
    size: "h-11 w-11",
    border: "border-[#88dcfb]/55",
    glow: "shadow-[0_0_26px_rgba(136,220,251,0.45)]",
    anim: "animate-float-slow",
    inner: true,
  },
  {
    top: "86%",
    right: "9%",
    size: "h-8 w-8",
    border: "border-[#c8b6ff]/65",
    glow: "shadow-[0_0_24px_rgba(200,182,255,0.5)]",
    anim: "animate-float-reverse",
    inner: false,
  },
];

const AmbientBackdrop = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [cursor, setCursor] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <>
      {/* Top scroll-progress aurora bar */}
      <motion.div
        style={{ scaleX }}
        className="aurora-bg fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left"
        aria-hidden="true"
      />

      {/* Fixed atmospheric grid, glows & floating neon rings */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle technical grid */}
        <div className="bg-grid-overlay absolute inset-0" />

        {/* Ambient blurred pastel aura clouds matching reference mood */}
        <div
          className="absolute -left-32 top-[-6rem] h-[34rem] w-[34rem] rounded-full opacity-20 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(200,182,255,0.85) 0%, rgba(136,220,251,0.2) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute -right-40 top-[24%] h-[38rem] w-[38rem] rounded-full opacity-18 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(247,168,196,0.8) 0%, rgba(200,182,255,0.22) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute left-[18%] top-[58%] h-[34rem] w-[34rem] rounded-full opacity-14 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(136,220,251,0.75) 0%, rgba(200,182,255,0.18) 60%, transparent 100%)",
          }}
        />

        {/* Cursor-following soft radial spotlight (desktop) */}
        <div
          className="hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-100 transition-opacity duration-300 lg:block"
          style={{
            position: "fixed",
            left: cursor.x,
            top: cursor.y,
            background:
              "radial-gradient(circle, rgba(200,182,255,0.065) 0%, rgba(247,168,196,0.025) 35%, transparent 70%)",
          }}
        />

        {/* Floating concentric neon-pastel rings */}
        {floatingRings.map((ring, idx) => (
          <div
            key={idx}
            className={`absolute hidden items-center justify-center rounded-full border-2 sm:flex ${ring.size} ${ring.border} ${ring.glow} ${ring.anim}`}
            style={{
              top: ring.top,
              left: ring.left,
              right: ring.right,
            }}
          >
            {ring.inner && (
              <span className="animate-pulse-ring h-1/2 w-1/2 rounded-full border border-white/40" />
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default AmbientBackdrop;

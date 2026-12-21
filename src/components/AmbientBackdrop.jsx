import { useEffect, useRef } from "react";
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
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const spotlightRef = useRef(null);

  // Zero-re-render GPU-accelerated cursor spotlight for buttery-smooth scrolling
  useEffect(() => {
    let rafId = null;
    let targetX = -500;
    let targetY = -500;

    const update = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${targetX - 230}px, ${targetY - 230}px, 0)`;
      }
      rafId = null;
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top scroll-progress aurora bar */}
      <motion.div
        style={{ scaleX }}
        className="aurora-bg fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left will-change-transform"
        aria-hidden="true"
      />

      {/* Fixed atmospheric grid, glows & floating neon rings */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden contain-strict"
        style={{ transform: "translateZ(0)" }}
        aria-hidden="true"
      >
        {/* Subtle technical grid */}
        <div className="bg-grid-overlay absolute inset-0" />

        {/* Ambient blurred pastel aura clouds (GPU promoted, no heavy CSS filter repaint on scroll) */}
        <div
          className="absolute -left-32 top-[-6rem] h-[34rem] w-[34rem] rounded-full opacity-25 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(200,182,255,0.68) 0%, rgba(136,220,251,0.18) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute -right-40 top-[22%] h-[40rem] w-[40rem] rounded-full opacity-22 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(247,168,196,0.62) 0%, rgba(200,182,255,0.18) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute left-[18%] top-[56%] h-[36rem] w-[36rem] rounded-full opacity-18 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(136,220,251,0.58) 0%, rgba(200,182,255,0.15) 45%, transparent 72%)",
          }}
        />

        {/* Cursor-following soft radial spotlight (desktop, zero React re-renders) */}
        <div
          ref={spotlightRef}
          className="fixed left-0 top-0 hidden h-[460px] w-[460px] rounded-full will-change-transform lg:block"
          style={{
            transform: "translate3d(-999px, -999px, 0)",
            background:
              "radial-gradient(circle, rgba(200,182,255,0.065) 0%, rgba(247,168,196,0.025) 35%, transparent 70%)",
          }}
        />

        {/* Floating concentric neon-pastel rings */}
        {floatingRings.map((ring, idx) => (
          <div
            key={idx}
            className={`absolute hidden items-center justify-center rounded-full border-2 will-change-transform sm:flex ${ring.size} ${ring.border} ${ring.glow} ${ring.anim}`}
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

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { MagneticButton } from "./Effects";
import resume from "../resume/Yasar_Arafath_Resume_2.docx?url";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Portfolio", href: "#projects", id: "projects" },
  { name: "Certificates", href: "#certifications", id: "certifications" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex w-full justify-center px-3 pt-3 sm:px-6 sm:pt-4"
    >
      {/* Perfectly Centered Responsive Frosted Pill Header */}
      <div
        className={`pointer-events-auto w-full transition-all duration-300 md:w-auto ${
          scrolled || menuOpen
            ? "rounded-2xl border border-white/[0.12] bg-[#0a0812]/85 shadow-[0_12px_40px_rgba(0,0,0,0.55),0_0_24px_rgba(200,182,255,0.08)] backdrop-blur-xl md:rounded-full"
            : "rounded-2xl border border-white/[0.07] bg-[#07060a]/45 backdrop-blur-md md:rounded-full"
        }`}
      >
        {/* Top Row */}
        <div className="flex h-14 items-center justify-center gap-1 px-3 sm:h-[3.75rem] sm:px-4">
          {/* Desktop & Tablet Centered Navigation (visible >= 768px) */}
          <nav
            className="hidden items-center justify-center gap-0.5 md:flex lg:gap-1"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium tracking-wide transition-colors lg:px-3 lg:text-[13px] xl:px-3.5 ${
                    isActive
                      ? "text-[#ffd8e6]"
                      : "text-[#beb5cc] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#f7a8c4]/25 bg-gradient-to-r from-[#88dcfb]/12 via-[#c8b6ff]/14 to-[#f7a8c4]/16 shadow-[0_0_16px_rgba(247,168,196,0.16)]"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}

            {/* Subtle Divider */}
            <span
              aria-hidden="true"
              className="mx-1.5 h-5 w-px bg-white/[0.12] lg:mx-2"
            />

            {/* Compact Centered Actions */}
            <a
              href={resume}
              download="Yasar_Arafath_Resume.docx"
              className="whitespace-nowrap rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-[#dad3e5] transition hover:border-[#c8b6ff]/50 hover:bg-white/[0.05] hover:text-white lg:px-3.5 lg:text-[13px]"
            >
              CV
            </a>
            <MagneticButton
              href="#contact"
              className="btn-aurora ml-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs lg:px-4 lg:text-[13px]"
            >
              Hire Me
            </MagneticButton>
          </nav>

          {/* Mobile-Only Centered Compact Controls (< 768px) */}
          <div className="flex w-full items-center justify-center gap-2.5 md:hidden">
            <a
              href={resume}
              download="Yasar_Arafath_Resume.docx"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#e6dff2] transition hover:border-[#c8b6ff]/50 hover:text-white"
            >
              <Download size={13} className="text-[#88dcfb]" />
              <span>CV</span>
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-aurora rounded-full px-4 py-2 text-xs"
            >
              Hire Me
            </a>

            <button
              type="button"
              className="icon-tile h-9 w-9 shrink-0 cursor-pointer rounded-full md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile-Only Centered Dropdown Drawer (< 768px) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08] px-3 pb-4 pt-2 md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.025 }}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-center text-[13px] font-medium transition ${
                      activeId === link.id
                        ? "border border-[#f7a8c4]/25 bg-gradient-to-r from-[#88dcfb]/14 via-[#c8b6ff]/14 to-[#f7a8c4]/16 text-white"
                        : "border border-transparent text-[#c9c0d8] hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;

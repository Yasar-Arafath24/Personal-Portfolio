import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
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
    const onScroll = () => setScrolled(window.scrollY > 28);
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
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#07060a]/80 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Stylized Geometric Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Yasar Arafath home"
          >
            <motion.span
              whileHover={{ scale: 1.06, rotate: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="inline-flex items-center"
            >
              <BrandMark className="h-6 w-auto drop-shadow-[0_0_14px_rgba(200,182,255,0.3)] transition group-hover:drop-shadow-[0_0_20px_rgba(247,168,196,0.5)] sm:h-7" />
            </motion.span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#ffd8e6]"
                      : "text-[#b6adc4] hover:text-white"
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
                      className="absolute inset-0 -z-10 rounded-lg border border-[#f7a8c4]/25 bg-gradient-to-r from-[#88dcfb]/10 via-[#c8b6ff]/12 to-[#f7a8c4]/14 shadow-[0_0_18px_rgba(247,168,196,0.16)]"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA group */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={resume}
              download="Yasar_Arafath_Resume2.docx"
              className="rounded-lg border border-white/12 px-3.5 py-2 text-[13px] font-medium text-[#d4cde0] transition hover:border-[#c8b6ff]/45 hover:bg-white/[0.04] hover:text-white"
            >
              CV
            </a>
            <MagneticButton
              href="#contact"
              className="btn-aurora px-5 py-2 text-[13px]"
            >
              Hire Me
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="icon-tile h-10 w-10 lg:hidden"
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
                  transition={{ duration: 0.18 }}
                >
                  <X size={20} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={20} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#0b0912]/95 pb-5 pt-3 backdrop-blur-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-1 px-1">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                      activeId === link.id
                        ? "bg-gradient-to-r from-[#88dcfb]/15 via-[#c8b6ff]/15 to-[#f7a8c4]/15 text-white"
                        : "text-[#c6bdd4] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <div className="mt-3 flex gap-3 px-1">
                  <a
                    href={resume}
                    download="Yasar_Arafath_Resume2.docx"
                    className="btn-outline-glass flex-1 py-2.5 text-sm"
                  >
                    Download CV
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="btn-aurora flex-1 py-2.5 text-sm"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;

import { useState } from "react";
import resume from "../resume/Yasar_Arafath_Resume_2.docx?url";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          <a
            href="#home"
            className="gradient-text text-xl font-bold tracking-tight sm:text-2xl"
          >
            Yaser Arafath
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-cyan-800"
              >
                {link.name}
              </a>
            ))}

            <a
              href={resume}
              download="Yasar_Arafath_Resume2.docx"
              className="primary-button min-h-10 px-4 py-2 text-sm"
            >
              Download CV
            </a>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-2xl text-slate-700 transition hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-slate-100 pb-5 pt-3 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-900"
              >
                {link.name}
              </a>
            ))}

            <a
              href={resume}
              download="Yasar_Arafath_Resume2.docx"
              className="primary-button mt-2 w-fit px-4 py-2.5 text-sm"
            >
              Download CV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        backdrop-blur-lg
        bg-slate-900/70
        border-b
        border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <a
            href="#home"
            className="
              text-2xl
              font-bold
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
            "
          >
            Yaser Arafath
          </a>

          {/* Desktop Menu */}

          <nav className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                  duration-300
                "
              >
                {link.name}
              </a>
            ))}

            <a
              href="/Yasar_Arafath_Resume_V2.docx"
              download
              className="
                px-5
                py-2.5
                rounded-xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                hover:scale-105
                transition
                duration-300
                font-medium
              "
            >
              Download CV
            </a>

          </nav>

          {/* Mobile Button */}

          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}

        {menuOpen && (
          <div
            className="
              md:hidden
              pb-6
              flex
              flex-col
              gap-4
            "
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
              >
                {link.name}
              </a>
            ))}

            <a
              href="/Yasar_Arafath_Resume_V2.docx"
              download
              className="
                w-fit
                px-5
                py-3
                rounded-xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
              "
            >
              Download CV
            </a>
          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;
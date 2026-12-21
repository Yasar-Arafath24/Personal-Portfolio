import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import BrandMark from "./BrandMark";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-10">
      {/* Upper subtle social & metadata strip matching reference contact footer */}
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 pb-10">
        <div className="flex items-center gap-3.5">
          <motion.a
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            href="https://github.com/Yasar-Arafath24"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-tile h-10 w-10"
            aria-label="GitHub profile"
          >
            <FaGithub size={16} />
          </motion.a>
          <motion.a
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            href="https://www.linkedin.com/in/yasar-arafath-365490333/"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-tile h-10 w-10"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn size={16} />
          </motion.a>
          <motion.a
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            href="mailto:yaseregspec@gmail.com"
            className="icon-tile h-10 w-10"
            aria-label="Email Yasar"
          >
            <Mail size={16} />
          </motion.a>
        </div>

        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs tracking-wide text-[#9f95b2]">
          <a href="tel:+916385748590" className="transition hover:text-white">
            +91 6385748590
          </a>
          <span className="text-white/20">|</span>
          <a
            href="mailto:yaseregspec@gmail.com"
            className="transition hover:text-white"
          >
            yaseregspec@gmail.com
          </a>
        </p>
      </div>

      {/* Signature Full-Width Iridescent Gradient Bottom Bar (Reference UI match) */}
      <div className="aurora-bg w-full text-[#0b0912]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-3.5 text-xs font-medium sm:flex-row sm:px-8">
          <p className="order-2 opacity-85 sm:order-1">
            © {new Date().getFullYear()} Yasar Arafath. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="order-1 transition-transform duration-300 hover:scale-105 sm:order-2"
          >
            <BrandMark inverted className="h-5 w-auto" />
          </a>

          <div className="order-3 flex items-center gap-5 opacity-85">
            <a href="#projects" className="transition hover:opacity-100">
              Portfolio
            </a>
            <a href="#experience" className="transition hover:opacity-100">
              Experience
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex cursor-pointer items-center gap-1 font-semibold transition hover:opacity-100"
              aria-label="Scroll back to top"
            >
              Top
              <ArrowUp
                size={13}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

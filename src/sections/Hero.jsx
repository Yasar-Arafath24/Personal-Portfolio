import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import profile from "../assets/images/yasar.jpeg";
import { personalInfo } from "../data/portfolioData";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-lg">
            <span className="w-8 h-[2px] bg-cyan-400"></span>
            Hello, I'm
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-3 leading-tight">
            Yaser
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {" "}Arafath
            </span>
          </h1>

          <div className="mt-4">
            <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold">
              {personalInfo.title}
            </h2>
          </div>

          <p className="mt-6 text-gray-400 leading-relaxed max-w-xl text-lg">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#projects"
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 transition-all duration-300 font-semibold shadow-lg shadow-cyan-500/25"
            >
              View Projects
            </a>

            <a
              href={personalInfo.resumeUrl}
              download
              className="px-7 py-3 rounded-xl border border-white/20 flex items-center gap-2 hover:bg-white/10 transition-all duration-300 font-semibold"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          <div className="flex gap-5 mt-10">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:text-cyan-400"
              aria-label="GitHub Profile"
            >
              <FaGithub size={22} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:text-cyan-400"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:text-cyan-400"
              aria-label="Send Email"
            >
              <Mail size={22} />
            </a>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="mt-16 flex items-center gap-2 text-gray-500 text-sm"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span>Scroll down</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 blur-3xl opacity-40 animate-pulse" />

            {/* Rotating ring */}
            <motion.div
              className="absolute -inset-4 rounded-full border-2 border-dashed border-cyan-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            <img
              src={profile}
              alt="Yaser Arafath"
              className="relative w-[300px] h-[300px] md:w-[360px] md:h-[360px] object-cover rounded-full border-4 border-white/20 shadow-2xl"
            />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg"
            >
              Available for Work 🚀
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
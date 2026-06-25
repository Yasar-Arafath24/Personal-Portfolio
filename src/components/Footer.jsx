import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Name */}

        <div className="text-center">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Yasar Arafath
          </h2>

          <p className="text-gray-400 mt-4">
            Full Stack Developer • AI Enthusiast • Cloud Learner
          </p>
        </div>

        {/* Social Links */}

        <div className="flex justify-center gap-6 mt-8">

          <a
            href="https://github.com/Yasar-Arafath24"
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-12 h-12
              rounded-full
              bg-white/5
              border border-white/10
              flex items-center justify-center
              hover:bg-cyan-500
              hover:scale-110
              transition-all duration-300
            "
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/yasar-arafath-365490333/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-12 h-12
              rounded-full
              bg-white/5
              border border-white/10
              flex items-center justify-center
              hover:bg-blue-600
              hover:scale-110
              transition-all duration-300
            "
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="mailto:yaseregspec@gmail.com"
            className="
              w-12 h-12
              rounded-full
              bg-white/5
              border border-white/10
              flex items-center justify-center
              hover:bg-red-500
              hover:scale-110
              transition-all duration-300
            "
          >
            <FaEnvelope size={22} />
          </a>

        </div>

        {/* Divider */}

        <div className="w-full h-px bg-white/10 my-8" />

        {/* Bottom Text */}

        <div className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Yasar Arafath. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white/70">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center">
          <h2 className="gradient-text text-3xl font-bold">Yasar Arafath</h2>
          <p className="mt-3 text-slate-500">
            Full Stack Developer <span className="px-1 text-cyan-700">·</span>{" "}
            AI Enthusiast <span className="px-1 text-cyan-700">·</span> Cloud
            Learner
          </p>
        </div>

        <div className="mt-7 flex justify-center gap-3">
          <a
            href="https://github.com/Yasar-Arafath24"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
            aria-label="GitHub profile"
          >
            <FaGithub size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/yasar-arafath-365490333/"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin size={19} />
          </a>
          <a
            href="mailto:yaseregspec@gmail.com"
            className="icon-button"
            aria-label="Email Yasar"
          >
            <FaEnvelope size={18} />
          </a>
        </div>

        <div className="my-8 h-px w-full bg-slate-200" />

        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Yasar Arafath. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

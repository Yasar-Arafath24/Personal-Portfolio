import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/images/yasar.jpeg";
import resume from "../resume/Yasar_Arafath_Resume_2.docx?url";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center px-6 pb-16 pt-28 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-semibold text-cyan-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Full Stack Developer
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
              Hi, I&apos;m
              <span className="gradient-text mt-2 block">Yasar Arafath</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Computer Science &amp; Business Systems undergraduate passionate
              about Full Stack Development, Artificial Intelligence, Machine
              Learning, and building thoughtful software that solves real-world
              challenges.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className="primary-button">
                View Projects
                <span aria-hidden="true">→</span>
              </a>
              <a
                  href={resume}
                  download="Yasar_Arafath_Resume2.docx"
                className="secondary-button"
              >
                Download CV
              </a>
            </div>

            <div className="mt-8 flex gap-3" aria-label="Social links">
              <a
                href="https://github.com/Yasar-Arafath24"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label="GitHub profile"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/yasar-arafath-365490333/"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="mailto:yaseregspec@gmail.com"
                className="icon-button"
                aria-label="Email Yasar"
              >
                <FaEnvelope size={19} />
              </a>
            </div>

            <div className="mt-11 flex flex-wrap gap-x-10 gap-y-5 border-t border-slate-200/80 pt-7">
              {[
                ["3", "Featured Projects"],
                ["15+", "Technologies"],
                ["5+", "Certifications"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="gradient-text text-2xl font-bold">{value}</p>
                  <p className="mt-1 text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center py-5">
            <div className="profile-frame h-72 w-72 sm:h-80 sm:w-80 md:h-[22rem] md:w-[22rem]">
              <img
                src={profile}
                alt="Portrait of Yasar Arafath"
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

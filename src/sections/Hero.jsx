import profile from "../assets/images/yasar.jpeg";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 mb-6">
              Full Stack Developer
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm

              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Yasar Arafath
              </span>
            </h1>

            <p className="mt-8 text-lg text-gray-400 max-w-2xl leading-8">
              Computer Science & Business Systems undergraduate passionate
              about Full Stack Development, Artificial Intelligence,
              Machine Learning and Automations, and building scalable software products
              that solve real-world business challenges.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="#projects"
                className="
                  px-8 py-4
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  hover:scale-105
                  transition-all
                  duration-300
                  font-semibold
                "
              >
                View Projects
              </a>

              <a
                href="/Yasar_Arafath_Resume_V2.docx"
                download
                className="
                  px-8 py-4
                  rounded-xl
                  border
                  border-white/20
                  hover:bg-white/10
                  transition-all
                  duration-300
                "
              >
                Download CV
              </a>

            </div>

            {/* Social Links */}

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/Yasar-Arafath24"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-14 h-14
                  rounded-xl
                  bg-white/5
                  border border-white/10
                  flex items-center justify-center
                  hover:bg-cyan-500
                  hover:scale-110
                  transition-all duration-300
                "
              >
                <FaGithub size={24} />
              </a>

              <a
  href="https://www.linkedin.com/in/yasar-arafath-365490333/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    w-14 h-14
    rounded-xl
    bg-white/5
    border border-white/10
    flex items-center justify-center
    hover:bg-blue-600
    hover:scale-110
    transition-all duration-300
  "
>
  <FaLinkedin size={24} />
</a>

              <a
                href="mailto:yaseregspec@gmail.com"
                className="
                  w-14 h-14
                  rounded-xl
                  bg-white/5
                  border border-white/10
                  flex items-center justify-center
                  hover:bg-red-500
                  hover:scale-110
                  transition-all duration-300
                "
              >
                <FaEnvelope size={24} />
              </a>

            </div>

            {/* Stats */}

            <div className="flex flex-wrap gap-10 mt-12">

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  2+
                </h3>
                <p className="text-gray-400">
                  Featured Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  15+
                </h3>
                <p className="text-gray-400">
                  Technologies
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  5+
                </h3>
                <p className="text-gray-400">
                  Certifications
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex justify-center">

            <div className="relative">

              <div
                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-500
                  to-purple-500
                  blur-3xl
                  opacity-40
                "
              />

              <img
                src={profile}
                alt="Yaser Arafath"
                className="
                  relative
                  w-80
                  h-70
                  md:w-96
                  md:h-96
                  object-cover
                  rounded-full
                  border-4
                  border-white/10
                  shadow-2xl
                  hover:scale-105
                  transition-all
                  duration-500
                "
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
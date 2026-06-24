const About = () => {
  return (
    <section
      id="about"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}

        <div className="mb-16">
          <p className="text-cyan-400 font-medium">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Executive Summary
          </h2>
        </div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div
            className="
            p-8
            rounded-3xl
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            "
          >
            <h3 className="text-2xl font-semibold mb-6">
              Who I Am
            </h3>

            <p className="text-gray-400 leading-8">
              I am a Computer Science and Business Systems
              undergraduate at EGS Pillay Engineering College
              with a strong passion for software engineering,
              artificial intelligence, cloud technologies,
              and scalable web applications.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              My focus is on creating impactful solutions
              through Full Stack Development, Machine Learning,
              API Engineering, and Cloud Platforms.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              I enjoy building real-world products that solve
              business problems and continuously learning
              modern technologies to stay ahead in the
              software industry.
            </p>
          </div>

          {/* Right Side */}

          <div className="grid sm:grid-cols-2 gap-6">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h3 className="text-4xl font-bold text-cyan-400">
                2+
              </h3>

              <p className="mt-3 text-gray-400">
                AI & Full Stack Projects
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h3 className="text-4xl font-bold text-cyan-400">
                5+
              </h3>

              <p className="mt-3 text-gray-400">
                Professional Certifications
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h3 className="text-4xl font-bold text-cyan-400">
                15+
              </h3>

              <p className="mt-3 text-gray-400">
                Technologies Learned
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h3 className="text-4xl font-bold text-cyan-400">
                2028
              </h3>

              <p className="mt-3 text-gray-400">
                Expected Graduation
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
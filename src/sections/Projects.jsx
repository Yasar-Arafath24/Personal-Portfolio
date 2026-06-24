const projects = [
  {
    title: "CodeMetric AI",
    description:
      "An AI-Powered Developer Productivity Intelligence Platform that analyzes coding activity, tracks developer performance, predicts productivity trends, and provides actionable insights using Machine Learning and Data Analytics.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Machine Learning",
      "Supabase",
    ],
    liveLink: "https://codemetric-ai-4.onrender.com/",
    gradient: "from-cyan-500 to-blue-600",
  },

  {
    title: "RetailIQ",
    description:
      "An AI-Powered Inventory Forecasting and Business Intelligence System that predicts future stock demand, monitors inventory levels, generates automated alerts, and helps businesses optimize operations.",
    technologies: [
      "Python",
      "Streamlit",
      "Machine Learning",
      "Pandas",
      "Forecasting",
      "Email Automation",
    ],
    liveLink: "https://retailiq-yasararafath.streamlit.app/",
    gradient: "from-purple-500 to-pink-500",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-cyan-400 font-medium">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured Projects
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-white/10
                rounded-3xl
                overflow-hidden
                hover:border-cyan-500/40
                transition-all
                duration-300
              "
            >

              {/* Header */}

              <div
                className={`h-2 bg-gradient-to-r ${project.gradient}`}
              ></div>

              <div className="p-8">

                <h3 className="text-3xl font-bold mb-5">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-cyan-500/10
                        border
                        border-cyan-500/20
                        text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-10">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-block
                      px-6
                      py-3
                      rounded-xl
                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-600
                      hover:scale-105
                      transition
                      duration-300
                    "
                  >
                    View Live Project →
                  </a>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;
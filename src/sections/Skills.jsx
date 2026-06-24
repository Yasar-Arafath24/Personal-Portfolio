const skills = [
  {
    category: "Programming Languages",
    technologies: ["C", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    technologies: [
      "React JS",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    technologies: [
      "Node.js",
      "Express.js",
      "Django",
      "Flask",
      "FastAPI",
      "REST API",
      "JWT Authentication",
    ],
  },
  {
    category: "Database",
    technologies: [
      "PostgreSQL",
      "MongoDB",
      "SQLAlchemy ORM",
    ],
  },
  {
    category: "Cloud & Tools",
    technologies: [
      "AWS",
      "Google Cloud",
      "Git",
      "GitHub",
      "CI/CD",
      "Firebase Hosting",
      "Postman",
      "VS Code",
      "Docker (Basics)",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-cyan-400 font-medium">
            Technical Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Technologies I Work With
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-white/10
                rounded-3xl
                p-8
                hover:border-cyan-500/50
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">

                {skill.technologies.map((tech, i) => (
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
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;
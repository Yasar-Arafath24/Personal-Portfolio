const skills = [
  {
    category: "Languages",
    technologies: ["Python", "JavaScript", "TypeScript"],
  },
  {
    category: "Frameworks & Libraries",
    technologies: [
      "React.js",
      "Vue.js",
      "Vite",
      "Node.js",
      "Django",
      "Flask",
      "FastAPI",
      "MERN Stack",
    ],
  },
  {
    category: "Databases",
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    category: "Data Science & Machine Learning",
    technologies: [
      "Prophet",
      "Scikit-learn",
      "SQLAlchemy",
      "APScheduler",
      "Streamlit",
      "ReportLab",
    ],
  },
  {
    category: "Cloud & DevOps",
    technologies: [
      "Render",
      "Vercel",
      "AWS Fundamentals",
      "Docker",
      "CI/CD Pipelines",
    ],
  },
  {
    category: "API & Version Control",
    technologies: ["Postman", "Swagger UI", "Git", "GitHub"],
  },
  {
    category: "Soft Skills",
    technologies: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Adaptability",
      "Time Management",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">Technical Skills</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Technologies I Work With
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <div key={skill.category} className="surface-card p-7">
              <h3 className="mb-6 text-xl font-semibold text-slate-900">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {skill.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="skill-chip px-3.5 py-2 text-sm"
                  >
                    {technology}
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

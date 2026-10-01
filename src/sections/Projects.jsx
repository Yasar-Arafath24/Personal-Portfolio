const projects = [
  {
    title: "CodeMetric AI",
    description:
      "A deployed developer-productivity SaaS that tracks repository health, commit frequency, and contribution metrics across GitHub repositories. An SQLAlchemy and APScheduler pipeline calculates a weighted Developer Productivity Index, while AI-driven analytics flag bottlenecks and trend anomalies. API responses stayed under two seconds in test load.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "React",
      "SQLAlchemy",
      "APScheduler",
      "Render",
    ],
    liveLink: "https://codemetric-ai-4.onrender.com/",
    gradient: "from-cyan-400 via-sky-500 to-indigo-500",
  },

  {
    title: "RetailIQ",
    description:
      "An AI-powered inventory forecasting and business intelligence system. Prophet time-series forecasts and Scikit-learn classification generate 14-day demand predictions with configurable confidence intervals. Automated purchase-order workflows reduced simulated overstock by 30%, while PDF reports and email alerts surface low-stock items.",
    technologies: [
      "Python",
      "Streamlit",
      "Prophet",
      "Scikit-learn",
      "ReportLab",
      "Email Alerts",
    ],
    liveLink: "https://retailiq-yasararafath.streamlit.app/",
    gradient: "from-violet-400 via-purple-500 to-fuchsia-500",
  },
  {
    title: "Passa Taxi Admin Dashboard(INTERNSHIP PROJECT)",
    description:
      "A real-time administration dashboard built as part of the Veyro Tech internship. It supports driver management, trip tracking, and booking analytics, with Firebase role-based access control protecting sensitive admin features and Firestore listeners powering live booking feeds.",
    technologies: [
      "Vue.js",
      "TypeScript",
      "Vite",
      "Firebase Auth",
      "Firestore",
    ],
    liveLink: "https://passa-taxi-website.web.app/",
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">
            Projects
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Featured Projects
          </h2>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article key={index} className="surface-card overflow-hidden">
              <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />
              <div className="p-7 sm:p-9">
                <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {project.title}
                </h3>
                <p className="leading-8 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="skill-chip px-3.5 py-2 text-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveLink && (
                  <div className="mt-8">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="primary-button"
                    >
                      View Live Project <span aria-hidden="true">→</span>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
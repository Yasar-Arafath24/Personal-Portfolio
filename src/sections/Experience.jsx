const experience = [
  {
    company: "Veyro Tech Gothenburg",
    location: "Remote, Sweden",
    role: "Full-Stack Developer Intern",
    period: "February 2026 – July 2026",
    highlights: [
      "Built customer-facing and admin modules from the ground up for Passa Taxi, a live taxi-booking platform.",
      "Created 15+ reusable Vue.js and TypeScript UI components, improving estimated re-render time by approximately 35%.",
      "Integrated Firebase Authentication, Firestore, and Cloud Storage for real-time bookings, role-based access, and media handling.",
      "Delivered three feature sprints ahead of schedule as part of a four-person remote team, and documented reusable components for developer onboarding.",
    ],
    technologies: ["Vue.js", "TypeScript", "Vite", "Firebase", "Agile"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">Experience</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Professional Experience
          </h2>
        </div>

        <div className="grid gap-6">
          {experience.map((item) => (
            <article key={item.company} className="surface-card p-7 sm:p-9">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="eyebrow">{item.role}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">
                    {item.company}
                  </h3>
                  <p className="mt-1 text-slate-500">{item.location}</p>
                </div>
                <span className="w-fit rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-900">
                  {item.period}
                </span>
              </div>

              <ul className="mt-7 grid gap-3 text-slate-600 sm:grid-cols-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 leading-7">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="skill-chip px-3.5 py-2 text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

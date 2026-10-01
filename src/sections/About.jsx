const About = () => {
  return (
    <section id="about" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="eyebrow">About Me</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Executive Summary
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="surface-card p-8 sm:p-10">
            <h3 className="mb-6 text-2xl font-semibold text-slate-900">
              Who I Am
            </h3>
            <p className="leading-8 text-slate-600">
              I am a Computer Science Engineering &amp; Business Systems
              undergraduate and full-stack developer focused on SaaS products,
              automated data pipelines, and AI-driven analytics. I build
              backend services with FastAPI and Firebase-powered features,
              paired with modular React and Vue frontends.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              I enjoy connecting engineering with business needs—turning
              forecasting and productivity insights into practical tools,
              reliable APIs, and clear, usable interfaces.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="surface-card p-7">
              <h3 className="gradient-text text-4xl font-bold">3</h3>
              <p className="mt-3 text-slate-600">
                Featured Projects
              </p>
            </div>
            <div className="surface-card p-7">
              <h3 className="gradient-text text-4xl font-bold">8.4</h3>
              <p className="mt-3 text-slate-600">
                Current CGPA
              </p>
            </div>
            <div className="surface-card p-7">
              <h3 className="gradient-text text-4xl font-bold">15+</h3>
              <p className="mt-3 text-slate-600">
                Reusable UI Components Built
              </p>
            </div>
            <div className="surface-card p-7">
              <h3 className="gradient-text text-4xl font-bold">4</h3>
              <p className="mt-3 text-slate-600">
                Teammates in Remote Agile Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
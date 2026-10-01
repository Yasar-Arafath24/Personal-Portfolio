const educationData = [
  {
    institution: "EGS Pillay Engineering College",
    location: "Nagapattinam, India",
    degree: "B.Tech in Computer Science Engineering & Business Systems",
    detail: "CGPA: 8.4",
    year: "Sep 2024 – Present",
  },
  {
    institution: "Government Higher Secondary School",
    location: "Thittacheri, India",
    degree: "Higher Secondary Certificate (HSC)",
    detail: "71%",
    year: "Jun 2023 – Mar 2024",
  },
  {
    institution: "Cauvery Public School",
    location: "Karaikal, India",
    degree: "Secondary School Leaving Certificate (CBSE)",
    detail: "68%",
    year: "Jun 2022 – Mar 2023",
  },
];

const Education = () => {
  return (
    <section id="education" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">Education</p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Academic Journey
          </h2>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyan-400 via-indigo-300 to-purple-200"></div>

          {educationData.map((item, index) => (
            <div key={index} className="relative mb-8 pl-16">
              <div className="absolute left-0 top-5 h-10 w-10 rounded-full border-4 border-white bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-md shadow-cyan-900/15"></div>

              <div className="surface-card p-7 sm:p-8">
                <div className="flex flex-col md:flex-row md:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                      {item.institution}
                    </h3>

                    <p className="mt-2 font-medium text-cyan-800">
                      {item.location}
                    </p>

                    <p className="mt-4 text-slate-700">
                      {item.degree}
                    </p>

                    {item.detail && (
                      <p className="mt-2 text-slate-500">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  <span className="h-fit rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-900">
                    {item.year}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
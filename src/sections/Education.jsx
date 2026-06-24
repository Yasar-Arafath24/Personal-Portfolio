const educationData = [
  {
    institution: "EGS Pillay Engineering College",
    location: "Nagapattinam, India",
    degree: "Bachelor of Technology in Computer Science and Business Systems",
    detail: "CGPA: 8.4 / 10.0",
    year: "2024 - 2028",
  },
  {
    institution: "Government Higher Secondary School",
    location: "Nagapattinam, India",
    degree: "Higher Secondary Certificate (HSC)",
    detail: "",
    year: "2023 - 2024",
  },
  {
    institution: "Cauvery Public School",
    location: "Karaikal, India",
    degree: "SSLC",
    detail: "",
    year: "2022 - 2023",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-cyan-400 font-medium">Education</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Academic Journey
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-5 top-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500"></div>

          {educationData.map((item, index) => (
            <div key={index} className="relative pl-16 mb-12">
              {/* Timeline Dot */}
              <div className="absolute left-0 top-5 w-10 h-10 rounded-full bg-cyan-500 border-4 border-slate-900"></div>

              {/* Card */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition duration-300">
                <div className="flex flex-col md:flex-row md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">
                      {item.institution}
                    </h3>

                    <p className="text-cyan-400 mt-2">
                      {item.location}
                    </p>

                    <p className="text-gray-300 mt-4">
                      {item.degree}
                    </p>

                    {item.detail && (
                      <p className="text-gray-400 mt-2">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 h-fit">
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
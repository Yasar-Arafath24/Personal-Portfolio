import { useState } from "react";

import googleCert from "../assets/certificates/certificate 1.jpg";
import awsCert from "../assets/certificates/certificate 2.jpg";
import accentureCert from "../assets/certificates/certificate 3.jpg";
import eduskillsCert from "../assets/certificates/certificate 4.jpg";
import infosysCert from "../assets/certificates/certificate 5.jpg";

const certifications = [
  {
    title: "Professional Cloud Architect",
    provider: "Google Cloud",
    image: googleCert,
  },
  {
    title: "AWS Developer Associate",
    provider: "Amazon Web Services",
    image: awsCert,
  },
  {
    title: "Software Engineering Job Simulation",
    provider: "Accenture Nordics",
    image: accentureCert,
  },
  {
    title: "Python Full Stack Developer",
    provider: "EduSkills",
    image: eduskillsCert,
  },
  {
    title: "Networking & Web Technology",
    provider: "Infosys Springboard",
    image: infosysCert,
  },
];

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certifications" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">
            Certifications
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Professional Certifications
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, index) => (
            <article key={index} className="surface-card overflow-hidden">
              <div className="h-56 overflow-hidden bg-slate-100">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-cyan-800">
                  {cert.provider}
                </p>

                <button
                  onClick={() => setSelectedCertificate(cert)}
                  className="primary-button mt-6"
                >
                  View Certificate
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/70 bg-white text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-slate-700 shadow-md transition hover:scale-105 hover:text-rose-600"
            >
              ✕
            </button>

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="max-h-[78vh] w-full bg-slate-50 object-contain"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-slate-900">
                {selectedCertificate.title}
              </h3>

              <p className="mt-2 text-cyan-800">
                {selectedCertificate.provider}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
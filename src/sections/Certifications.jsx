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
    <section id="certifications" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-cyan-400 font-medium">
            Certifications
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Professional Certifications
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-white/10
                rounded-3xl
                overflow-hidden
                hover:border-cyan-500/50
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-110
                    transition-transform
                    duration-500
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold">
                  {cert.title}
                </h3>

                <p className="text-cyan-400 mt-2">
                  {cert.provider}
                </p>

                <button
                  onClick={() => setSelectedCertificate(cert)}
                  className="
                    mt-6
                    px-5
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
                  View Certificate
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Modal */}
      {selectedCertificate && (
        <div
          className="
            fixed
            inset-0
            bg-black/80
            backdrop-blur-sm
            flex
            items-center
            justify-center
            z-50
            p-4
          "
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="
              relative
              bg-slate-900
              rounded-3xl
              max-w-5xl
              w-full
              overflow-hidden
              border
              border-cyan-500/30
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCertificate(null)}
              className="
                absolute
                top-4
                right-4
                z-10
                bg-red-500
                w-10
                h-10
                rounded-full
                text-white
                font-bold
                hover:scale-110
                transition
              "
            >
              ✕
            </button>

            {/* Certificate Image */}
            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="
                w-full
                max-h-[85vh]
                object-contain
                bg-slate-950
              "
            />

            {/* Footer */}
            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {selectedCertificate.title}
              </h3>

              <p className="text-cyan-400 mt-2">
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
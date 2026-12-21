import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Eye, X } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SpotlightCard from "../components/SpotlightCard";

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

  useEffect(() => {
    if (!selectedCertificate) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCertificate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCertificate]);

  return (
    <section
      id="certifications"
      className="relative z-10 px-4 py-20 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          watermark="CERTIFICATES"
          title="VERIFIED CREDENTIALS"
          subtitle="Industry certifications and simulations validating cloud, full-stack, and networking foundations."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  className="relative h-52 w-full cursor-pointer overflow-hidden border-b border-white/[0.08] bg-[#120f1c] text-left focus:outline-none"
                  aria-label={`Preview ${cert.title}`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#07060a]/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0b0912]/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
                      <Eye size={14} className="text-[#88dcfb]" />
                      Inspect
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-2.5">
                    <Award
                      size={17}
                      className="mt-0.5 shrink-0 text-[#f7a8c4] transition-transform duration-300 group-hover:scale-110"
                    />
                    <div>
                      <h3 className="font-heading text-base font-semibold leading-snug text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wide text-[#c8b6ff]">
                        {cert.provider}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="btn-outline-glass mt-5 w-full cursor-pointer py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    View Certificate
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Smooth Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040307]/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedCertificate(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0e0b16] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate"
                className="icon-tile absolute right-4 top-4 z-10 h-9 w-9 cursor-pointer bg-[#0b0912]/85 backdrop-blur-md"
              >
                <X size={18} />
              </button>

              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="max-h-[75vh] w-full bg-[#09070f] object-contain"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-sm text-[#c8b6ff]">
                    {selectedCertificate.provider}
                  </p>
                </div>
                <span className="aurora-bg rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0b0912]">
                  Verified
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;

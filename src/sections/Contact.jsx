import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (status) setStatus(null);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await emailjs.send(
        "service_abc123",
        "template_qfl80zi",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "V8yMfFWkEqnT9yOUR"
      );

      setStatus({
        type: "success",
        text: "Message sent successfully! I'll get back to you soon.",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: "Failed to send message. Please try again or email me directly.",
      });
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative z-10 px-4 pb-16 pt-20 sm:px-8 sm:pt-32"
    >
      <div className="relative mx-auto max-w-2xl">
        {/* Soft ambient radial bloom behind form (no heavy filter blur repaint) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-full max-w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-22"
          style={{
            background:
              "radial-gradient(circle, rgba(247,168,196,0.45) 0%, rgba(200,182,255,0.28) 40%, rgba(136,220,251,0.12) 68%, transparent 78%)",
          }}
        />

        <SectionTitle watermark="CONTACT ME" title="SEND ME EMAIL" />

        {/* Quick Contact Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-8 flex flex-wrap items-center justify-center gap-3 text-xs text-[#c7bed6]"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yaseregspec@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="skill-pill max-w-full px-3.5 py-2"
          >
            <Mail size={13} className="shrink-0 text-[#88dcfb]" />
            <span className="break-all">yaseregspec@gmail.com</span>
          </a>
          <a href="tel:+916385748590" className="skill-pill px-3.5 py-2">
            <Phone size={13} className="text-[#c8b6ff]" />
            <span>+91 6385748590</span>
          </a>
          <span className="skill-pill px-3.5 py-2">
            <MapPin size={13} className="text-[#f7a8c4]" />
            <span>Nagapattinam, Tamil Nadu</span>
          </span>
        </motion.div>

        {/* Minimalist Dark Glass Form Matching Reference */}
        <motion.form
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={sendMessage}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              aria-label="Your name"
              className="aurora-input px-4 py-3.5 text-sm"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              aria-label="Your email"
              className="aurora-input px-4 py-3.5 text-sm"
            />
          </div>

          <textarea
            rows="5"
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            required
            aria-label="Your message"
            className="aurora-input resize-y px-4 py-3.5 text-sm"
          />

          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-400/35 bg-rose-500/10 text-rose-200"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={17} className="shrink-0" />
                ) : (
                  <AlertCircle size={17} className="shrink-0" />
                )}
                <span>{status.text}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center pt-2">
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.03 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className="btn-outline-glass group cursor-pointer px-8 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{loading ? "Sending..." : "Send Message"}</span>
              <Send
                size={15}
                className={`text-[#f7a8c4] transition-transform duration-300 ${
                  loading
                    ? "animate-pulse"
                    : "group-hover:-translate-y-0.5 group-hover:translate-x-1"
                }`}
              />
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

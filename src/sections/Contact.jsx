import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    setLoading(true);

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

      alert("Message Sent Successfully 🚀");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert("Failed To Send Message");
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <p className="eyebrow">
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Get In Touch
          </h2>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <a
            href="mailto:yaseregspec@gmail.com"
            className="surface-card flex items-center gap-3 p-4 text-sm text-slate-600"
          >
            <FaEnvelope className="shrink-0 text-cyan-700" aria-hidden="true" />
            <span className="break-all">yaseregspec@gmail.com</span>
          </a>
          <a
            href="tel:+916385748590"
            className="surface-card flex items-center gap-3 p-4 text-sm text-slate-600"
          >
            <FaPhone className="shrink-0 text-cyan-700" aria-hidden="true" />
            <span>+91 6385748590</span>
          </a>
          <div className="surface-card flex items-center gap-3 p-4 text-sm text-slate-600">
            <FaMapMarkerAlt
              className="shrink-0 text-cyan-700"
              aria-hidden="true"
            />
            <span>Nagappattinam, Tamil Nadu</span>
          </div>
        </div>

        <form
          onSubmit={sendMessage}
          className="surface-card p-6 sm:p-9"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            aria-label="Your name"
            className="mb-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            aria-label="Your email"
            className="mb-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            aria-label="Your message"
            className="mb-5 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
          />

          <button
            type="submit"
            disabled={loading}
            className="primary-button disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;
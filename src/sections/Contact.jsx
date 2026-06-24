import { useState } from "react";
import emailjs from "@emailjs/browser";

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
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-cyan-400 font-medium">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Get In Touch
          </h2>
        </div>

        <form
          onSubmit={sendMessage}
          className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
          "
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              mb-5
              outline-none
            "
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              mb-5
              outline-none
            "
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-slate-900
              mb-5
              outline-none
            "
          />

          <button
            type="submit"
            disabled={loading}
            className="
              px-8
              py-4
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              hover:scale-105
              transition
            "
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contact;
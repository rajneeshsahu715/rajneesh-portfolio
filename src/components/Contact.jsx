import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_olmpkdo",
        "template_tt3u6hi",
        form.current,
        "8NaMQTV9s1kw103GH",
      )
      .then(() => {
        alert("Message Sent Successfully ✅");

        form.current.reset();
      })
      .catch((error) => {
        console.log(error);

        alert("Failed to send message ❌");
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex justify-center items-center px-6 py-20"
    >
      <div
        className="
        max-w-4xl
        w-full
        bg-white/10
        backdrop-blur-lg
        border
        border-white/20
        rounded-3xl
        p-10
        "
      >
        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-10">
          Contact Me
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-xl bg-black/20 text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-4 rounded-xl bg-black/20 text-white"
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Your Message"
            required
            className="w-full p-4 rounded-xl bg-black/20 text-white"
          />

          <button
            type="submit"
            className="
            w-full
            bg-cyan-400
            text-black
            py-4
            rounded-xl
            font-bold
            "
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;

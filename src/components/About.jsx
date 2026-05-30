import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex justify-center items-center px-6 bg-black text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="
          max-w-4xl
          backdrop-blur-lg
          bg-white/10
          border border-white/20
          rounded-3xl
          p-10
          shadow-2xl
        "
      >
        <h2 className="text-5xl font-bold text-cyan-400 mb-6">About Me</h2>

        <p className="text-lg leading-8 text-gray-300">
          I am a passionate Full Stack Developer and Python Programmer who loves
          building modern, responsive and scalable web applications. I work with
          React.js, Node.js, Express, MongoDB and Python. I enjoy creating clean
          UI designs and AI-powered projects that solve real-world problems.
        </p>
      </motion.div>
    </section>
  );
}

export default About;

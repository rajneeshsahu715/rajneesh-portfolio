import React from "react";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Hospital Management System",

    description:
      "Full stack hospital management project with patient records and admin dashboard.",

    github: "https://github.com/",

    live: "https://example.com",
  },

  {
    title: "Weather Prediction App",

    description: "Weather prediction system using Machine Learning and Python.",

    github: "https://github.com/",

    live: "https://example.com",
  },

  {
    title: "Spam Detection System",

    description:
      "Machine learning project for detecting spam emails using Python.",

    github: "https://github.com/",

    live: "https://example.com",
  },

  {
    title: "AI Portfolio Website",

    description: "Modern animated portfolio built with React and Tailwind CSS.",

    github: "https://github.com/",

    live: "https://example.com",
  },
];

function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <h2
        className="
        text-5xl
        font-bold
        text-center
        text-cyan-400
        mb-16
        "
      >
        My Projects
      </h2>

      <div
        className="
        grid
        md:grid-cols-2
        gap-10
        max-w-6xl
        mx-auto
        "
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              rotateY: 5,
            }}
            className="
            bg-white/10
            backdrop-blur-lg
            border
            border-white/20
            rounded-3xl
            p-8
            shadow-2xl
            "
          >
            <h3
              className="
              text-3xl
              font-bold
              text-cyan-400
              mb-4
              "
            >
              {project.title}
            </h3>

            <p
              className="
              text-gray-300
              leading-7
              mb-6
              "
            >
              {project.description}
            </p>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="
                px-6
                py-3
                rounded-full
                bg-cyan-400
                text-black
                font-bold
                hover:scale-105
                transition
                "
              >
                GitHub
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="
                px-6
                py-3
                rounded-full
                border
                border-cyan-400
                text-cyan-400
                hover:bg-cyan-400
                hover:text-black
                transition
                "
              >
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

import React from "react";

import { motion } from "framer-motion";

const skills = [
  {
    name: "HTML",
    level: "95%",
  },

  {
    name: "CSS",
    level: "90%",
  },

  {
    name: "JavaScript",
    level: "85%",
  },

  {
    name: "React JS",
    level: "85%",
  },

  {
    name: "Node JS",
    level: "80%",
  },

  {
    name: "MongoDB",
    level: "75%",
  },

  {
    name: "Python",
    level: "70%",
  },

  {
    name: "Tailwind CSS",
    level: "90%",
  },
];

function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-20">
      <h2
        className="
        text-5xl
        font-bold
        text-center
        text-cyan-400
        mb-16
        "
      >
        My Skills
      </h2>

      <div
        className="
        grid
        md:grid-cols-2
        gap-10
        max-w-5xl
        mx-auto
        "
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="
            bg-white/10
            backdrop-blur-lg
            border
            border-white/20
            rounded-2xl
            p-6
            shadow-xl
            "
          >
            <div className="flex justify-between mb-3">
              <h3 className="text-xl font-semibold text-white">{skill.name}</h3>

              <span className="text-cyan-400 font-bold">{skill.level}</span>
            </div>

            <div
              className="
              w-full
              bg-gray-700
              rounded-full
              h-3
              "
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1 }}
                className="
                bg-cyan-400
                h-3
                rounded-full
                "
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

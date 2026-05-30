import React from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import myphoto from "../assets/myphoto.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-7xl">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <span className="text-cyan-400">Rajneesh Kumar Sahu</span>
          </h1>

          <div className="text-2xl md:text-4xl mt-6 text-pink-400 font-semibold">
            <ReactTyped
              strings={[
                "Full Stack Developer",
                "React Developer",
                "Python Developer",
                "AI Enthusiast",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </div>

          <p className="mt-8 text-lg leading-8 text-gray-300 max-w-2xl">
            I am a passionate Full Stack Developer and Python Programmer from
            India. I specialize in building modern, responsive and animated
            websites using React.js, Tailwind CSS, Node.js and MongoDB. I also
            create AI-powered applications, machine learning projects and
            premium UI designs. My goal is to build futuristic digital
            experiences that are fast, user-friendly and visually stunning.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="px-8 py-4 bg-cyan-400 text-black rounded-full font-bold hover:scale-105 transition">
              Hire Me
            </button>

            <a
              href="/resume.pdf"
              download
              className="px-8 py-4 border border-cyan-400 text-cyan-400 rounded-full font-bold hover:bg-cyan-400 hover:text-black transition"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative group">
            <img
              src={myphoto}
              alt="Rajneesh"
              className="w-[320px] h-[320px] md:w-[450px] md:h-[450px] object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_40px_cyan] group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl -z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

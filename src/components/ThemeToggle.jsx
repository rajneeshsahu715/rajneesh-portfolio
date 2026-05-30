import React from "react";

import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="
      fixed
      top-5
      right-5
      z-50
      p-4
      rounded-full
      bg-white/10
      backdrop-blur-lg
      border
      border-white/20
      text-cyan-400
      shadow-xl
      hover:scale-110
      transition
      "
    >
      {darkMode ? <FaSun size={22} /> : <FaMoon size={22} />}
    </button>
  );
}

export default ThemeToggle;

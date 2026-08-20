import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode((previous) => {
      const newMode = !previous;

      if (newMode) {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }

      return newMode;
    });
  };

  return (
    <header className="site-header">
      <nav className="navbar">

        <div className="logo">
          RS
        </div>

        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#skills">Skills</a>
          </li>

          <li>
            <a href="#projects">Projects</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          type="button"
        >
          {darkMode ? "🌙" : "🌞"}
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
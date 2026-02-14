// src/components/Navbar.js
import React from "react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="nav-logo">Portfolio</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
          <button
            className="btn btn-highlight"
            onClick={() => {
              window.open("/assets/assets/Siddaraju_Resume.pdf", "_blank");
            }}
          >
            Resume
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

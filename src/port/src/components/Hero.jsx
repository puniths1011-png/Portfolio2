import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import profileImg from "/assets/assets/profile1.png";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-left">
          <p className="hero-badge">Hello, I'm</p>
          <h1 className="hero-name">Siddaraju S</h1>

          {/* Animated Role */}
          <b>
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Software Developer",
                2000,
                "MERN Stack Developer",
                2000,
              ]}
              wrapper="p"
              repeat={Infinity}
              className="hero-role"
              speed={50}
            />
          </b>
          <p className="about-text">
            Full-stack web developer crafting responsive and scalable
            applications with React, Node.js, and SQL technologies.
          </p>

          <div className="hero-buttons">
            <button
              className="btn"
              onClick={() => {
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Hire Me
            </button>

            <a href="#contact">
              <button className="btn outline">Contact Info</button>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://www.linkedin.com/in/siddaraju-s-7b0665307"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <FaLinkedin className="hero-social-icon" />
            </a>
            <a
              href="https://github.com/puniths1011-png"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <FaGithub className="hero-social-icon" />
            </a>
            <a
              href="mailto:siddaraju102004@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <HiOutlineMail className="hero-social-icon" />
            </a>
          </div>

          <div className="hero-contact">
            <span>Bengaluru, India</span>
          </div>
        </div>

        {/* Profile Photo */}
        <div className="hero-right">
          <div className="hero-avatar" style={{ overflow: "hidden" }}>
            <img
              src={profileImg}
              alt="Siddaraju Profile"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

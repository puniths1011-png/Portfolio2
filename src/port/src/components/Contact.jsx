// src/components/Contact.js
import React from "react";
import { FaLinkedin, FaGithub, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have a question or want to work together? Send me a message!
        </p>
        <br />
        <div className="contact-content">
          <div className="contact-info-column">
            <h3>Contact Information</h3>
            <p className="contact-description">
              Fill out the form below or reach out to me directly.
            </p>

            <div className="contact-item">
              <HiOutlineMail className="contact-icon" />
              <span>siddaraju102004@gmail.com</span>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+91 7019099162</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Bengaluru, India</span>
            </div>

            <div className="contact-socials">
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
          </div>

          <div className="contact-form-column">
            <div className="contact-form-card">
              <form>
                <input type="text" placeholder="Name" className="form-input" />
                <input
                  type="email"
                  placeholder="Email"
                  className="form-input"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="form-input"
                />
                <textarea
                  placeholder="Message"
                  rows="6"
                  className="form-textarea"
                ></textarea>
                <button type="submit" className="btn btn-full-width">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

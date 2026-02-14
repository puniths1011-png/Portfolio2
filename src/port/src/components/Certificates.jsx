// src/components/Certificates.js
import React from "react";

const certifications = [
  {
    title: "Machine Learning ",
    org: "NPTEL (IIT Madras)",
    description:
      "Certified in Machine Learning concepts including supervised and unsupervised learning, SVMs, and neural networks.",
    link: "https://drive.google.com/file/d/1hoF80IVb-nYo7OSubP-YrPSdqniE1Gjk/view?usp=sharing",
  },
  {
    title: "Generative AI in Action",
    org: "IBM Skills Network",
    description:
      "Comprehensive course on generative AI techniques, including GANs and VAEs.",
    link: "/assets/assets/Gen.jpg",
  },
  {
    title: "AWS Certified Solutions Architect",
    org: "Intellipaat",
    description:
      "Expertise in designing distributed systems and cloud architecture on AWS.",
    link: "https://intellipaat.com/academy/certificate-link/?Yz0xNjU0JnU9MjIxNDMzJmV4dD0x",
  },
  {
    title: "AI Fundamentals professional certificate",
    org: "Cisco Networking Academy",
    description:
      "Ai fundamentals course covering AI concepts, applications, and ethical considerations.",
    link: "/assets/assets/AI.pdf",
  },
  {
    title: "Web Development Bootcamp",
    org: "Udemy",
    description:
      "Web development fundamentals including HTML, CSS, Bootstrap, and JavaScript.",
    link: "https://www.udemy.com/certificate/UC-129b7fbd-535c-4b3b-9c46-25b97d02c2e1/",
  },
  {
    title: "Mastering REST APIs with Node.js",
    org: "SkillEdge",
    description:
      "Mastering REST API development using Node.js, Express, and AWS services.",
    link: "/assets/assets/Rest.png",
  },
];

const Certificates = () => {
  return (
    <section id="certificates">
      <div className="container">
        <h2 className="section-title">Certificates</h2>
        <div className="certificates-grid">
          {certifications.map((c) => (
            <div className="certificate-card" key={c.title}>
              <h3 className="certificate-title">{c.title}</h3>
              <p className="certificate-org">{c.org}</p>
              <p className="certificate-description">{c.description}</p>
              {c.link && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;

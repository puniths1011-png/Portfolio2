// src/components/Projects.js
import React from "react";

const projects = [
  {
    title:
      "Blockchain Based Decentralized Cloud Storage with Data Deduplication",
    description:
      "A decentralized cloud storage system built on blockchain technology with secure data deduplication capabilities.",
    tags: ["Python", "Blockchain", "JavaScript"],
    metrics: [
      "90% data retrieval accuracy",
      "Reduced storage redundancy by 40%",
      "< 2s response latency",
    ],
    github:
      "https://github.com/puniths1011-png/Blockchain-based-secure-cloud-storage-with-data-deduplicatin",
    image: "/Block.png", // Added image path
  },
  {
    title: "MERN Chat App",
    description:
      "A real-time chat application built using MERN stack with authentication and Socket.io integration.",
    tags: ["Express", "Node.js", "React", "MongoDB"],

    metrics: [
      "Real-time messaging with Socket.io",
      "JWT-based authentication",
      "Supports 10+ concurrent users",
    ],
    github: "https://github.com/puniths1011-png",
    image: "/chat.png", // Added image path
  },
  {
    title: "E-Learning Platform",
    description:
      "An interactive e-learning web application developed using Agile methodology with course management, user authentication, and progress tracking features.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    metrics: [
      "Course enrollment & progress tracking",
      "Secure login & role-based access",
      "Admin dashboard for course management",
    ],
    github: "https://github.com/puniths1011-png/E-Learning-Platform",
    image: "/ELearn.png", // Added image path
  },
  {
    title: "Volume and Brightness Control Using Hand Gesture",
    description:
      "Control the volume and screen brightness of a laptop using hand gestures with OpenCV and MediaPipe.",
    tags: ["Python", "OpenCV", "MediaPipe"],
    metrics: [
      "95% gesture detection accuracy",
      "Real-time camera processing",
      "Smooth brightness & volume adjustment",
    ],
    github:
      "https://github.com/puniths1011-png/Control-the-Volume-and-Brightness-using-Hand-Gesture",
    image: "/vbc.png", // Added image path
  },
];

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.title}>
              <div className="project-image">
              <img src={p.image} alt={p.title} />
            </div>
            <div className="project-body">
                <div className="project-tags">
                    {p.tags.map((tag, index) => (
                        <span key={index} className="project-tag">{tag}</span>
                    ))}
                </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
                <ul className="project-metrics">
                    {p.metrics.map((metric, index) => (
                        <li key={index}>{metric}</li>
                    ))}
                </ul>
              <div className="project-actions">
                <a href={p.github} target="_blank" rel="noreferrer">
                  <button className="btn outline">Github</button>
                </a>
              </div>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

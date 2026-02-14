// src/components/About.js
import React from "react";

const About = () => {
  return (
    <section id="about">
      <div className="container about-inner">
        <div className="about-left">
          <h3 className="section-subtitle">Who I Am</h3>
          <br />
          <p className="about-text">
            I'm a passionate developer and full-stack engineer. I specialize in
            creating generative AI applications that solve real-world problems.
          </p>
          <p className="about-text">
            With experience in Python, JavaScript, React, and more, I build
            end-to-end solutions from data processing pipelines to beautiful
            user interfaces. I'm constantly exploring the latest advancements in
            AI and applying them to innovative projects.
          </p>
        </div>
        <div className="about-right">
          <h2 className="section-title">About Me</h2>
          <div className="about-cards">
            <div className="about-card">
              <p className="about-card-title">Experience</p>
              <p className="about-text">
                <b>
                  <div>Wizzybix Private Limited</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Software Engineering – MERN Stack Intern
                  </p>{" "}
                </b>
                Worked on full-stack web application development using MongoDB,
                Express.js, React, and Node.js, building responsive and scalable
                features. Contributed to API integration, UI enhancements, and
                performance optimization in real-time project environments.
              </p>
            </div>
            <div className="about-card">
              <p className="about-card-title">Education</p>
                <p className="font-medium text-foreground text-sm">
                  B.E. in Information Science & Engineering
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Maharaja Institute of Technology Mysuru
                </p>
                <p className="text-xs text-muted-foreground">
                  VTU University • 2022 - 2026
                </p>
                <p className="text-xs mt-2">
                  CGPA:{" "}
                  <span className="text-accent font-semibold">8.5/10</span>
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

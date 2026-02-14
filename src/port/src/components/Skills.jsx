// src/components/Skills.js
import React from "react";

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <p className="skill-title">Frontend Development</p>
            <div className="skill-chips">
              <span className="chip">HTML</span>
              <span className="chip">CSS</span>
              <span className="chip">JavaScript</span>
              <span className="chip">React</span>
              <span className="chip">Tailwind CSS</span>
            </div>
          </div>
          <div className="skill-card">
            <p className="skill-title">Backend Development</p>
            <div className="skill-chips">
              <span className="chip">Node.js</span>
              <span className="chip">Express.js</span>

              <span className="chip">MySQL</span>
              <span className="chip">MongoDB</span>
            </div>
          </div>
          <div className="skill-card">
            <p className="skill-title">Programming Languages</p>
            <div className="skill-chips">
              <span className="chip">JavaScript</span>
              <span className="chip">Python</span>
              <span className="chip">C++</span>
              <span className="chip">Java</span>
              <span className="chip">C</span>
            </div>
          </div>
          <div className="skill-card">
            <p className="skill-title">Developer Tools</p>
            <div className="skill-chips">
              <span className="chip">GitHub</span>
              <span className="chip">VS Code</span>
              <span className="chip">Git</span>
              <span className="chip">Vite</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

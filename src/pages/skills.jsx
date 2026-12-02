
import React from "react";

function Skills() {
  const skills = [
    {
      title: "Langages de programmation",
      items: ["HTML", "CSS", "JavaScript", "Python", "PHP"]
    },
    {
      title: "Frameworks & Bibliothèques",
      items: ["React", "Bootstrap", "Tailwind CSS", "Node.js"]
    },
    {
      title: "Outils informatiques",
      items: ["VS Code", "Git", "GitHub", "Figma", "MySQL"]
    }
  ];

  return (
    <div className="skills-page">
      <h1>Mes Compétences</h1>
      <p className="skills-description">
        Voici les technologies et outils que je maîtrise
        dans le domaine du développement informatique.
      </p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h2>{skill.title}</h2>

            <div className="skill-list">
              {skill.items.map((item, i) => (
                <span className="skill-item" key={i}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;


import React from "react";

function Projects() {
  const projects = [
    {
      id: 1,
      titre: "Portfolio Personnel",
      description: "Un site web pour présenter mon profil, mes compétences et mes réalisations.",
      technologies: ["React", "CSS", "JavaScript"],
      lien: "#"
    },
    {
      id: 2,
      titre: "Application To-Do List",
      description: "Une application pour organiser les tâches et gérer les activités quotidiennes.",
      technologies: ["React", "CSS", "JavaScript"],
      lien: "#"
    },
    {
      id: 3,
      titre: "Site E-commerce",
      description: "Un site web pour afficher des produits et découvrir une boutique en ligne.",
      technologies: ["HTML", "CSS", "JavaScript"],
      lien: "#"
    }
  ];

  return (
    <section className="projects">
      <h1>Mes Projets</h1>

      <p className="subtitle">
        Découvrez quelques projets que j'ai réalisés.
      </p>

      <div className="Projects-container">
        {projects.map((projet) => (
          <div className="project-card" key={projet.id}>
            <h2>{projet.titre}</h2>

            <p>{projet.description}</p>

            <div className="technologies">
              {projet.technologies.map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}
            </div>

            <a href={projet.lien} className="Projects-btn">
              Voir le projet
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

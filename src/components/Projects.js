import React from "react";

function Projects() {
  const projects = [
    { name: "Portfolio Website", description: "Responsive React + Node.js portfolio", link: "https://github.com/24B11CS292/portfolio-website" },
    { name: "Expense Tracker", description: "Full-stack blog platform with CRUD", link: "https://github.com/meesalapravallika16/AMSD-Project" },
    { name: "Library Management System", description: "Java + SQL student record manager", link: "https://github.com/24B11CS292/LIbrary_Management_System" }
  ];

  return (
    <section>
      <h2>Projects</h2>
      <ul>
        {projects.map((proj, i) => (
          <li key={i}>
            <strong>{proj.name}</strong>: {proj.description} – <a href={proj.link}>View</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;

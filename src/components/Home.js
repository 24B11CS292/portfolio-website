import React from "react";

function Home() {
  const profile = {
    name: "Mugada Gaya",
    title: "Full-Stack Developer",
    education: [
      { degree: "B.Tech in Computer Science", institution: "Aditya University", year: "2024–2028", cgpa: "9.19/10" },
      { degree: "Intermediate (MPC)", institution: "Narayana Junior College", year: "2022–2024", percentage: "94%" }
    ],
    skills: ["React.js", "Node.js", "Java", "SQL", "MongoDB", "C++"]
  };

  return (
    <section>
      <h1>Welcome to My Portfolio</h1>
      <p>{profile.title} skilled in {profile.skills.join(", ")}.</p>
      <h3>Education</h3>
      <ul>
        {profile.education.map((edu, i) => (
          <li key={i}>{edu.degree} at {edu.institution} ({edu.year}) – {edu.cgpa || edu.percentage}</li>
        ))}
      </ul>
    </section>
  );
}

export default Home;

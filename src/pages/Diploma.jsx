import React from "react";
import "./Diploma.css";

export default function Diploma() {
  const diplomas = [
    { title: "Electrical Engineering Diploma", desc: "Understand electric circuits, power distribution, and electrical machinery." },
    { title: "Electronics & Telecommunication Diploma", desc: "Explore communication technology, electronic systems & embedded devices." },
    { title: "Computer Engineering Diploma", desc: "Gain expertise in coding, hardware fundamentals, networks & software systems." },
    { title: "Civil Engineering Diploma", desc: "Focus on building technology, material science, structural analysis & land surveying." },
    { title: "Information Technology Diploma", desc: "Learn database management, programming, web development & IT services." },
    { title: "Mechanical Engineering Diploma", desc: "Study machinery, production systems, CAD tools & industrial design concepts." }
  ];

  return (
    <section className="section">
      <div className="container">
        <h1 style={{ textAlign: "center" }}>Diploma Programs</h1>
        <p style={{ textAlign: "center", marginBottom: 32 }}>
          Advance your career with industry-focused technical and professional diploma courses.
        </p>

        <div className="grid-3">
          {diplomas.map((d, i) => (
            <div className="dip-card" key={i}>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

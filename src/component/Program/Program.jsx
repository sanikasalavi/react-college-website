import React from "react";
import { Link } from "react-router-dom";
import "./Program.css";
import program1 from "../../assests/program-1.png";
import program2 from "../../assests/program-2.png";
import program3 from "../../assests/program-3.png";

export default function Program() {
  const cards = [
    { img: program1, title: "Diploma", desc: "Diploma / Technical / Skill Courses", link: "/diploma" },
    { img: program2, title: "Graduation Degree", desc: "B.A. / B.Sc. / B.Com / B.Tech Programs", link: "/graduation-degree" },
    { img: program3, title: "Post Graduation Degree", desc: "M.A. / M.Sc. / M.Com / M.Tech / MBA Programs", link: "/post-degree" }
  ];

  return (
    <section id="programs" className="section">
      <div className="container">
        <h2 style={{ textAlign: "center", marginBottom: 8 }}>Our Programs</h2>
        <p style={{ textAlign: "center", marginBottom: 28 }}>
          Career-focused diplomas, degrees & professional certifications.
        </p>

        <div className="grid-3">
          {cards.map((c, i) => (
            <div className="prog-card" key={i}>
              <img src={c.img} alt={c.title} />
              <div className="prog-body">
                <h3>{c.title}</h3>
                <p className="prog-desc">{c.desc}</p>

                <div className="prog-actions">
                  
                  {/* View More Button */}
                  {c.link && (
                    <Link className="prog-link" to={c.link}>
                      View More
                    </Link>
                  )}

                  {/* Contact Button */}
                  <a className="prog-link contact-btn" href="/#contact">
                    Apply
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

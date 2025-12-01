import React from "react";
import "./PostDegree.css";

export default function PostDegree() {
  return (
    <div className="degree-container">
      <h1 className="degree-title">Post Graduation Programs</h1>
      <p className="degree-subtitle">
        Advance your career with our specialized Postgraduate courses.
      </p>

      <div className="degree-grid">
        <div className="degree-card">
          <h3>MBA</h3>
          <p>Programs in Finance, Marketing, HR, Operations & Management.</p>
        </div>

        <div className="degree-card">
          <h3>MCA</h3>
          <p>Advanced programs in software development, IT & applications</p>
        </div>

        <div className="degree-card">
          <h3>M.Sc</h3>
          <p>Advanced programs in Physics, Chemistry, Biology & Mathematics.</p>
        </div>

        <div className="degree-card">
          <h3>M.Tech</h3>
          <p>Advanced programs in Engineering, Technology & Innovation.</p>
        </div>

        <div className="degree-card">
          <h3>MA</h3>
          <p>Advanced programs in Arts, Humanities & Social Sciences.</p>
        </div>

        <div className="degree-card">
          <h3>M.Com</h3>
          <p>Advanced programs in Accounting, Finance & Business Management.</p>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import "./GraduationDegree.css";

export default function GraduationDegree() {
  return (
    <div className="degree-page">
      <h1 className="degree-title">Graduation Degree</h1>
      <p className="degree-subtitle">
        Choose from a wide range of business and management programs.
      </p>

      <div className="degree-grid">
        <div className="degree-card">
          <h3>BE / B.Tech (Engineering)</h3>
          <p>Innovative engineering programs with diverse specializations.</p>
        </div>

        <div className="degree-card">
          <h3>BBA (Bachelor of Business Administration)</h3>
          <p>Business management, leadership skills & entrepreneurial training.</p>
        </div>

        <div className="degree-card">
          <h3>BCA (Bachelor of Computer Applications)</h3>
          <p>Prepare for a career in software, apps & technology.</p>
        </div>

        <div className="degree-card">
          <h3>B.Sc (Bachelor of Science)</h3>
          <p>Build a strong foundation in scientific disciplines.</p>
        </div>
      </div>
    </div>
  );
}

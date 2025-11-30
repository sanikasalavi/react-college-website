import React from "react";
import "./Hero.css";
import heroImg from "../../assests/hero.png";

export default function Hero() {
  return (
    <section 
      id="home" 
      className="hero" 
      // We apply the background image here using inline styles so the import works
      style={{ backgroundImage: `url(${heroImg})` }} 
    >
      {/* This div creates the dark blue color over the image */}
      <div className="hero-overlay"></div>

      <div className="hero-text">
        <h1 className="hero-title">We ensure better education for a better world</h1>
        <p className="hero-sub">
          A skill-focused curriculum that empowers students for success in modern education.
        </p>

        <div className="hero-ctas">
          <button className="btn">Explore More <img src="" alt="" /></button>
        </div>
      </div>
    </section>
  );
}
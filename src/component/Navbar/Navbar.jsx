import React, { useEffect, useState } from "react";
import "./Navbar.css";

// Check your folder name: 'assets' or 'assests'
import logo from "../../assests/logo.png";
import menuIcon from "../../assests/menu-icon.png";

export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle menu
  const toggleMenu = () => {
    menuOpen ? setMenuOpen(false) : setMenuOpen(true);
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    };
    
    window.addEventListener("scroll", handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    // REMOVED 'container' class here so the background fits the full screen
    <nav className={`${sticky ? "dark-nav" : ""}`}>
      
      <img src={logo} alt="logo" className="logo" />
      
      <ul className={menuOpen ? "" : "hide-menu"}>
        <li className="close-menu"><button onClick={toggleMenu}>×</button></li>
        <li><a href="#home" onClick={toggleMenu}>Home</a></li>
        <li><a href="#programs" onClick={toggleMenu}>Program</a></li>
        <li><a href="#about" onClick={toggleMenu}>About us</a></li>
        <li><a href="#campus" onClick={toggleMenu}>Campus</a></li>
        <li><a href="#testimonials" onClick={toggleMenu}>Testimonials</a></li>
        <li><a href="#contact" onClick={toggleMenu}>Contact us</a></li>
      </ul>
      
      <img 
        src={menuIcon} 
        alt="menu" 
        className="menu-icon" 
        onClick={toggleMenu} 
      />
    </nav>
  );
}
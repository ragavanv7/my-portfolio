import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="nav-logo">
        RAGAVAN
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/experience">Experience</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/contact">Contact Me</Link></li>
        <li><Link to="/admin">Admin Login</Link></li>
        
      </ul>

      <a href="mailto:ragavanvenkatesan2002@gmail.com"
         className="hire-btn">
        Hire Me
      </a>

    </nav>
  );
};

export default Navbar;

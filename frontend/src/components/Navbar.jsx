
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="nav-logo">
        RAGAVAN
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>

        <ul className="nav-links">
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About Me</Link></li>
          <li><Link to="/skills" onClick={closeMenu}>Skills</Link></li>
          <li><Link to="/experience" onClick={closeMenu}>Experience</Link></li>
          <li><Link to="/projects" onClick={closeMenu}>Projects</Link></li>
          <li><Link to="/education" onClick={closeMenu}>Education</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact Me</Link></li>
          <li><Link to="/admin" onClick={closeMenu}>Admin Login</Link></li>
        </ul>

        <Link
          to="/hire-me"
          className="hire-btn"
          onClick={closeMenu}
        >
          Hire Me
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;

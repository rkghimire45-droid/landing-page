import "./Navbar.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <img
            src="/logo.png" 
            alt="Logo"
            className="h-100 w-100 object-contain"
        />
      </div>

      {/* Menu */}
      <ul className="navbar-menu">
        <li>About</li>
        <li>Services</li>
        <li>Our Works</li>
        <li>Testimonials</li>
        <li>Blogs</li>
        <li>Contact</li>
      </ul>

      {/* Global Dropdown */}
      <div className="navbar-action">
        <button className="global-btn" onClick={() => setOpen(!open)}>
          📍 Global <span className="arrow">▼</span>
        </button>

        {open && (
          <div className="dropdown">
            <p>Australia</p>
            <p>Nepal</p>
            <p>USA</p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

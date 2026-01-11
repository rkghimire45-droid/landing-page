import "./Navbar.css";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/">
          <img src="/logo.png" alt="Logo" />
        </Link>
      </div>

      {/* Menu */}
      <ul className="navbar-menu">
        <li className={location.pathname === "/about" ? "active" : ""}>
          <Link to="/about">About</Link>
        </li>
        <li className={location.pathname === "/services" ? "active" : ""}>
          <Link to="/services">Services</Link>
        </li>
        <li className={location.pathname === "/works" ? "active" : ""}>
          <Link to="/works">Our Works</Link>
        </li>
        <li className={location.pathname === "/testimonials" ? "active" : ""}>
          <Link to="/testimonials">Testimonials</Link>
        </li>
        <li className={location.pathname === "/blogs" ? "active" : ""}>
          <Link to="/blogs">Blogs</Link>
        </li>
        <li className={location.pathname === "/contact" ? "active" : ""}>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {/* Dropdown */}
      <div className="navbar-action">
        <button onClick={() => setOpen(!open)}>
          📍 Global ▼
        </button>

        {open && (
          <div className="dropdown">
            <p onClick={() => setOpen(false)}>Australia</p>
            <p onClick={() => setOpen(false)}>Nepal</p>
            <p onClick={() => setOpen(false)}>USA</p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
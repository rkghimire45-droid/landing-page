import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Logo */}
        <div className="footer-logo">
          <img src="logo.png" alt="EmpericTech Logo" />
        </div>

        {/* Navigation */}
        <ul className="footer-nav">
          <li>About</li>
          <li>Services</li>
          <li>Testimonials</li>
          <li>Contact</li>
        </ul>

        {/* Copyright */}
        <p className="footer-copy">
          © 2025 All rights reserved by <span>EmpericTech</span>
        </p>

        {/* Legal links */}
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Disclaimer</a>
          <span>|</span>
          <a href="#">Terms & Agreement</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

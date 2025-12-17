import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* BRAND */}
        <div>
          <h2 className="footer-logo">Jobify</h2>
          <p className="footer-tagline">
            India’s smart job portal for IT & Non-IT careers.
          </p>
        </div>

        {/* QUICK LINKS */}
       <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/about">About</Link>
        </div>

        {/* SUPPORT */}
       <div>
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        {/* CONTACT */}
        <div>
          <h4>Contact</h4>
          <p>support@jobify.com</p>
          <p>+91 98765 43210</p>
          <p>India</p>
        </div>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Jobify. All rights reserved.
      </p>
    </footer>
  );
}


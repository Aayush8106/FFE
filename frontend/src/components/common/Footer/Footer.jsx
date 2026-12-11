import "./Footer.css";
import logo from "../../../assets/Logo5.png";
import { Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-content">

          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="FreeFlow CDN" />
            </div>

            <p>
              Your media hosting platform.
              Upload, store and share your media with ease.
            </p>
          </div>

          <div className="footer-links">
            <h5>Product</h5>
            <a href="#">Home</a>
            <a href="#">Features</a>
            <a href="#">API Docs</a>
            <a href="#">Dashboard</a>
          </div>

          <div className="footer-links">
            <h5>Resources</h5>
            <a href="#">Documentation</a>
            <a href="#">API Reference</a>
            <a href="#">Support</a>
            <a href="#">FAQs</a>
          </div>

          <div className="footer-links">
            <h5>Account</h5>
            <a href="#">Login</a>
            <a href="#">Sign Up</a>
            <a href="#">Settings</a>
          </div>

          <div className="footer-links">
            <h5>Legal</h5>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Acceptable Use</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Logo. All rights reserved.</p>

          <div className="footer-socials">
            <a href="#">GitHub</a>
            <a href="#"><Mail size={20} /></a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;
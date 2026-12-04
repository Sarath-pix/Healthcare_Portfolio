
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>Venkatesan Mahalingam<span>.</span></h2>
            <p>
              Healthcare leadership built on purpose, people and meaningful impact.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#about">About</a>
            <a href="#expertise">Expertise</a>
            <a href="#experience">Experience</a>
            <a href="#recognition">Recognition</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-connect">
            <h3>Let&apos;s Connect</h3>
            <a href="mailto:venkatesancvm@gmail.com">
              <Mail size={17} />
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/venkatesan-mahalingam-66b86824/"
              target="_blank"
              rel="noopener noreferrer"
            >
             <ArrowUpRight size={17} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Venkatesan Mahalingam. All rights reserved.</p>

          <a href="#top" className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

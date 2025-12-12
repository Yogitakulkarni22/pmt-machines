import React from "react";
import "./footer.css";
import linkedinIcon from "../assets/Hero-images/ln.png";


export default function Footer() {
  return (
    <footer className="footer">

      {/* Dot background */}
      <div className="footer-dots"></div>

      <div className="footer-container">

        {/* LEFT — LOGO + SOCIAL */}
        <div className="footer-left">
          <img src="./logoblack.png" alt="PMT Machines Logo" className="footer-logo" />

          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
           <img src={linkedinIcon} alt="LinkedIn" className="footer-social" />

          </a>
        </div>

        {/* CENTER — CONTACT */}
        <div className="footer-contact">

          <h3 className="footer-heading">Get in Touch</h3>

          <div className="footer-locations">

            <div className="location-block">
              <h4>Pune, Maharashtra</h4>
              <p>
                Behind PCMC Building, Mumbai-Pune Road,<br />
                Pimpri, Pune 411 018, Maharashtra, India.
              </p>
              <p className="footerno">+91 20 27426219 – 24</p>
              <p className="footerno">marketing@pmtmachines.com</p>
            </div>

            <div className="location-block">
              <h4>Baroda, Gujarat</h4>
              <p>
                178, Kadachhala, Halol 389 350 Dist.<br />
                Panchmahal, Gujarat, India.
              </p>
              <p className="footerno">+91 9662044508</p>
              <p className="footerno">mkt.brd@pmtmachines.com</p>
            </div>

          </div>
        </div>

        {/* RIGHT — QUICK LINKS */}
        <div className="footer-links">
          <h3 className="footer-heading">Quick Links</h3>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/events">Events</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/home">Home</a></li>
            <li><a href="/services">Services</a></li>
          </ul>
        </div>

      </div>

      {/* BOTTOM STRIP */}
      <div className="footer-bottom">
        <span>PMT Machines Ltd.</span>

        <div className="footer-bottom-links">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms and Conditions</a>
        </div>
      </div>

    </footer>
  );
}

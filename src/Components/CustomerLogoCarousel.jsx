// src/Components/CustomerLogoCarousel.jsx

import React from "react";
import "./CustomerLogoCarousel.css";

// Add your logo imports manually (inside assets/logos folder)
// import logo1 from "../assets/logos/logo1.png";
import logo2 from "../assets/logos/logo2.png";
// import logo3 from "../assets/logos/logo3.png";
import logo4 from "../assets/logos/logo4.png";
import logo5 from "../assets/logos/logo5.png";
import logo6 from "../assets/logos/logo6.png";
// import logo7 from "../assets/logos/logo7.png";
import logo8 from "../assets/logos/logo8.png";
import logo9 from "../assets/logos/logo9.png";
// import logo10 from "../assets/logos/logo10.png";
import logo11 from "../assets/logos/logo11.png";
import logo12 from "../assets/logos/logo12.png";
// import logo5 from "../assets/logos/logo5.png";

export default function CustomerLogoCarousel() {
  const logos = [ logo2,  logo4,logo5, logo6,  logo8,logo9,logo11,logo12];

  return (
    <section className="customer-carousel-section">
      <div className="carousel-glass">
        <div className="carousel-track">
          {logos.concat(logos).map((logo, index) => (
            <div key={index} className="carousel-item">
              <img src={logo} alt={`Customer ${index}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// src/Components/SectionBanner.jsx

import React from "react";
import "./SectionBanner.css";

export default function SectionBanner({ text, buttonLabel }) {
  return (
    <div className="section-banner">

      <div className="banner-text">
        A Legacy of Precision Built Over Six <br/> Decades of Excellence
      </div>

      <button className="banner-btn">
        Contact
      </button>

    </div>
  );
}

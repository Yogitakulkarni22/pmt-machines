import React, { useState } from "react";
import "./productPage.css";

// Import popup
import EnquiryPopup from "../Components/EnquiryPopup";

export default function ProductPage({
  title,
  badge,
  mainImage,
  description,
  specs,
  applications,
  related,
  catalogue,
}) {
  const [activeTab, setActiveTab] = useState("specs"); // default tab
  const [showEnquiry, setShowEnquiry] = useState(false); // NEW — popup state

  return (
    <div className="product-page">

      {/* TOP TITLE */}
      <div className="pp-title-row">
        <h2 className="pp-title">{title}</h2><br/>
        {badge && <span className="pp-badge">{badge}</span>}
      </div>

      <hr className="pp-title-line1" />

      {/* DESCRIPTION + IMAGE */}
      <div className="pp-top-section">

        {/* LEFT DESCRIPTION */}
        <div className="pp-description-box">
          <h3>Product Description</h3>

          <ul className="pp-description-list">
            {description.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* 🔥 New Popup-triggering button */}
          <button 
            className="pp-btn2"
            onClick={() => setShowEnquiry(true)}
          >
            Download Catalogue
          </button>

          <hr className="pp-title-line" />
        </div>

        {/* RIGHT IMAGE */}
        <div className="pp-image-box">
          <img src={mainImage} alt={title} />
        </div>
      </div>

      {/* SPECIFICATIONS & APPLICATIONS SECTION */}
      <div
        className={`pp-spec-section ${
          activeTab === "specs" ? "active-section" : activeTab === "apps" ? "active-section" : ""
        }`}
      >
        <div className="pp-buttons">

          {/* SPECIFICATIONS TAB */}
          <button
            className={`pp-btn ${activeTab === "specs" ? "active" : ""}`}
            onClick={() => setActiveTab("specs")}
          >
            Specifications
          </button>

          {/* APPLICATIONS TAB */}
          <button
            className={`pp-btn ${activeTab === "apps" ? "active" : ""}`}
            onClick={() => setActiveTab("apps")}
          >
            Applications
          </button>

        </div>

        {/* ⭐ SPECIFICATIONS TABLE ⭐ */}
        {activeTab === "specs" && (
          <table className="pp-spec-table">
            <thead>
              <tr>
                <th>Specifications</th>
                <th>Type</th>
                <th>Value</th>
              </tr>
            </thead>
<tbody>
  {specs.map((row, i) => {
    const isFirstOfGroup = i === 0 || specs[i - 1].name !== row.name;
    const groupRowCount = specs.filter(item => item.name === row.name).length;

    return (
      <tr key={i}>
        {/* LEFT CELL (NAME) — show once with rowspan */}
        {isFirstOfGroup && (
          <td rowSpan={groupRowCount} className="spec-name-cell">
            {row.name}
          </td>
        )}

        {/* Type */}
        <td>{row.unit}</td>

        {/* Value */}
        <td>{row.value}</td>
      </tr>
    );
  })}
</tbody>


          </table>
        )}

        {/* ⭐ APPLICATIONS CONTENT ⭐ */}
        {activeTab === "apps" && (
          <div className="pp-applications-box">
            <ul>
              {applications && applications.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

      </div>

      {/* RELATED PRODUCTS */}
      <div className="pp-related-section">
        <h3>Related Products</h3>

        <div className="pp-related-slider">
          <div className="pp-related-track">

            {related.map((item, i) => (
              <div key={i} className="pp-related-item">
                <img src={item.image} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}

            {/* Duplicate for infinite loop */}
            {related.map((item, i) => (
              <div key={"dup-" + i} className="pp-related-item">
                <img src={item.image} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* 🔥 POPUP RENDERED HERE */}
      {showEnquiry && (
        <EnquiryPopup 
          onClose={() => setShowEnquiry(false)} 
          catalogue={catalogue}
        />
      )}

    </div>
  );
}

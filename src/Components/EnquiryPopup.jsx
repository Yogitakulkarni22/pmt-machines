import React from "react";
import Enquiry from "../Pages/Enquiry";
import "./EnquiryPopup.css";

export default function EnquiryPopup({ onClose, catalogue }) {
  return (
    <div className="popup-overlay">
      <div className="popup-box">

        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>×</button>

        {/* Enquiry Form Component */}
        <Enquiry 
          onSuccess={onClose} 
          catalogue={catalogue}
        />

      </div>
    </div>
  );
}

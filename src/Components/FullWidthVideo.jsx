import React from "react";
import "./FullWidthVideo.css";
import heroVideo from "../assets/Hero-images/Pmt.mp4";

export default function FullWidthVideo() {
  return (
    <div className="full-video-container">
      <video className="full-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
        <source src={heroVideo} type="video/quicktime" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

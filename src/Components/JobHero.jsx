import React, { useState, useEffect, useRef } from "react";
import "./hero.css";
import video1 from "../assets/Hero-images/video2.mp4";
// import video2 from "../assets/Hero-images/video3.mp4";
// import video3 from "../assets/Hero-images/video1.mp4";
// import video4 from "../assets/Hero-images/Hero3.mp4";

export default function JobHero() {
  const slides = [
    {
      video: video1,
      title: "Engineering Precision for a Greener Tomorrow",
      subtitle: "Sustainable Energy Engineering Solutions",
    },
    {
      video: video1,
      title: "Empowering Mobility",
      subtitle: "Rail & Transport Manufacturing Solutions",
    },
    {
      video: video1,
      title: "Precision That Protects",
      subtitle: "Critical Component Manufacturing",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef(null);

  // Smooth, non-stopping auto-change
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Change video without freezing
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.src = slides[currentIndex].video;

      // Ensure smooth autoplay
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero">

      {/* Background Video */}
      <video
  ref={videoRef}
  className="hero-video"
  autoPlay
  muted
  loop
  playsInline
  webkit-playsinline="true"
  preload="auto"
></video>

      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      {/* Dynamic Content */}
      <div className="hero-content">
        <h1>{slides[currentIndex].title}</h1>
        <p>{slides[currentIndex].subtitle}</p>
        <button className="explore-btn">Explore</button>
      </div>

      {/* Arrows */}
      <button className="arrow left" onClick={handlePrev}>‹</button>
      <button className="arrow right" onClick={handleNext}>›</button>
    </section>
  );
}

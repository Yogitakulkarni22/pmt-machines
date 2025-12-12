import React, { useState, useEffect, useRef } from "react";
import "./hero.css";
import video1 from "../assets/Hero-images/Hero1.mp4";
import video2 from "../assets/Hero-images/Hero2.mp4";
import video3 from "../assets/Hero-images/Hero4.mp4";
import video4 from "../assets/Hero-images/Hero3.mp4";

export default function Hero() {
  const slides = [
    {
      title: "Precision That Drives Every Journey",
      subtitle: "Automotive & EV Manufacturing Solutions",
    },
    {
      video: video2,
      title: "Engineering Accuracy for the World’s Most Demanding Systems",
      subtitle: "Nuclear & Special-Purpose Manufacturing Solutions",
    },
    {
      video: video3,
      title: "Precision That Elevates Performance",
      subtitle: "Aerospace Component Manufacturing",
    },{
      video: video4,
      title: "Metal Cutting Enabling Manufacturing Expertise through Industry",
      subtitle: "Tools for Metal Cutting & Industrial Engineering Solutions",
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

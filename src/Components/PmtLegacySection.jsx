import React from "react";
import { useEffect } from "react";

import "./PmtLegacySection.css";

import machineImg from "../assets/Hero-images/IndiaMap.mp4";

export default function PmtLegacySection() {
    useEffect(() => {
    const section = document.querySelector(".facts-box");
    const spans = document.querySelectorAll(".facts-box span");

    const config = [
      { start: 250, end: 900 },  
      { start: 1500, end: 50000 }, 
      { start: 5, end: 30 }      
    ];

    let played = false;

    const animateNumbers = () => {
      if (played) return;
      played = true;

      spans.forEach((span, i) => {
        let start = config[i].start;
        const end = config[i].end;
        const speed = (end - start) / 25;

        const update = () => {
          start += speed;
          span.innerText = Math.floor(start) + (i === 2 ? "%" : "+");

          if (start < end) {
            requestAnimationFrame(update);
          } else {
            span.innerText = end + (i === 2 ? "+" : "+");
          }
        };

        update();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) animateNumbers();
      },
      { threshold: 0.4 }
    );

    observer.observe(section);
  }, []);

  return (
    <section className="pmt-section">
      <h5 className="small-heading">Crafting Excellence Since 1961</h5>

      <h2 className="main-heading1">
       World Class Machining Solutions
      </h2>

      <div className="pmt-content">
       <div className="left-box">
  <h3 className="sub-heading">The PMT Legacy</h3>
  <p>
    <b>PMT Machines Limited</b> is one of the largest machine tool manufacturing
    companies in India, successfully operating for more than <b>50 years. </b>
    PMT was started in 1961 as Traub India, a subsidiary of Traub Germany.
    The manufacturing unit was acquired by PMTML in 1979.
  </p>
  <p>
    The company later absorbed technologies from various German and Swiss
    machine tool companies like <b>Voumard, Fortuna, Mikrosa, Pittler</b> to
    manufacture world-class Turning and Grinding machines in India.
  </p>
  <p>
    PMT has state-of-the-art manufacturing facilities located at Pimpri,
    Pune, spread over a sprawling area of<b> 47,346 sq. meters.</b> In 2007,
    PMT acquired Elb India at Halol to manufacture high-precision Surface
    Grinding Machines in India.
  </p>
          <button className="know-more-btn">
            Know More →
          </button>
        </div>

        {/* CENTER IMAGE */}
       <div className="image-box">
  <video
    src={machineImg}
    autoPlay
    loop
    muted
    playsInline
    className="machine-video"
  ></video>
</div>


        {/* RIGHT FACTS */}
        <div className="facts-box">
          <ul>
            <li><span>900+</span>Employees</li>
            <li><span>50000+</span>Machines across globally</li>
            <li><span>30+</span>Countries</li>
            <li><span>25+</span>Clients</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

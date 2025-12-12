import React, { useState } from "react";
import Header from "../Components/Header";
import "./About.css";

import heroImg from "../assets/Hero-images/factory.jpg";
import designImg from "../assets/Hero-images/design.jpg"; 
import overviewImg from "../assets/Hero-images/about1.png"; 
import factoryImg from "../assets/Hero-images/factory2.jpg"
import saleImg from "../assets/Hero-images/group.jpg"
export default function About() {
  const [active, setActive] = useState("Overview");

  const tabs = [
    "Overview",
    "Design & Development",
  
    "Sales & Service Network",

    "Mission & Vision",
      "Manufacturing Infrastructure",
  ];

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="about-hero-overlay">
          <h1>Engineering Excellence, Since 1961</h1>
          <p>
            Delivering precision and reliability in manufacturing through
            innovative technologies and unparalleled expertise.
          </p>
        </div>
      </section>
     <p className="pmt-tagline">PMT – Engineering Precision.<br/> Building Trust.</p>


      {/* ---------- BUTTON TAB SECTION ---------- */}
      <div className="about-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={active === tab ? "tab-btn active" : "tab-btn"}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ---------- TAB CONTENT BELOW BUTTONS ---------- */}
      <div className="about-content">
       {active === "Overview" && (
  <div className="about-two-col">
    
    {/* LEFT TEXT SECTION */}
    <div className="left">
      <p>
        PMT Machines Ltd. has a legacy of engineering excellence spanning over five
        decades. With successful technical collaborations with leading German and Swiss 
        machine tool companies such as Traub, Voumard, Fortuna, Mikrosa, and Pittler, 
        PMT pioneered world-class Turning and Grinding solutions in India.<br /><br />

        To strengthen its manufacturing capabilities, PMT acquired ELB India 
        (Halol, Gujarat) to manufacture high-precision Surface Grinding machines. 
        Over the years, the company has built a reputation for Precision, Reliability, 
        Performance, and Productivity.<br /><br />

        With more than 30,000 machines operating across India and global markets, PMT 
        continues to deliver advanced technological solutions with precision and 
        consistency. The company remains committed to offering customized Turning and 
        Grinding solutions tailored to current and future industry needs.
      </p>
    </div>

    {/* RIGHT IMAGE SECTION */}
    <div className="right">
      <img src={overviewImg} alt="Overview" />
    </div>
  </div>
)}


        {active === "Design & Development" && (
  <div className="about-two-col">
    <div className="left">
      <p>
        PMT has a strong in-house R&D foundation to address evolving industry
        challenges and demanding applications. Our team continuously works on developing 
        new technologies, enhancing existing designs, and delivering cost-effective 
        custom solutions.<br /><br />
        Consistent innovation ensures that PMT machines deliver high productivity, 
        optimum efficiency, and high repeatability to end users.
      </p>
     <h1 className="QA">Quality Assurance</h1>
     <p>Quality is at the core of PMT. The company follows a robust ISO 9001:2015 certified quality management system, regularly audited by TÜV Cert Germany. With modern QC systems and precision measurement equipment, PMT ensures every machine meets global quality benchmarks.</p>
    </div>

    <div className="right">
      <img src={designImg} alt="Design & Development" />
    </div>
  </div>
)}


       {active === "Manufacturing Infrastructure" && (
  <div className="about-two-col">

    {/* LEFT SIDE — MANUFACTURING INFRASTRUCTURE */}
    <div className="left">
      <h2 className="section-title">Manufacturing Infrastructure</h2>

      <ul className="about-list">
        <li>State-of-the-art machining facilities</li>
        <li>Advanced tooling, jigs & fixtures</li>
        <li>Industrial engineering systems</li>
        <li>Skilled workforce and best practices</li>
      </ul>

      <p className="about-note">
       <b> Every product reflects the company's commitment to delivering
        precision and long-term reliability.</b>
      </p>

      <h2 className="section-title mt-30">Assembly Capability</h2>

      <ul className="about-list">
        <li>Hand-scraped precision for improved accuracy</li>
        <li>Skillful spindle assembly for optimal runout performance</li>
        <li>Pre-loaded slides for durability and repeatability</li>
        <li>Process-wise tooling and fixturing to achieve desired capability</li>
      </ul>

      <p className="about-note">
       <b> Every machine is fine-tuned and validated to deliver optimum performance.</b>
      </p>
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="right1">
      <img src={factoryImg} alt="Manufacturing Infrastructure" />
    </div>

  </div>
)}


    {active === "Sales & Service Network" && (
  <div className="about-two-col">

    {/* LEFT SIDE CONTENT */}
    <div className="left">
      <h2 className="section-title">Sales & Service Network</h2>

      <p>
        PMT is a market leader in several product categories and is the
        <b> world’s largest manufacturer of Automats and India’s largest manufacturer of CNC Internal Grinding Machines.</b>
        <br /><br />
        With a strong domestic and international presence, we provide lifetime
        service and application support — even beyond warranty.
        <br /><br />
        Our support network spans:
        <br />
        <b>
          Mumbai, Delhi, Bengaluru, Jamshedpur, Vadodara, Chennai, Kolkata,
          Coimbatore, Nashik, Chandigarh, and global centers in USA, Germany,
          and Brazil.
        </b>
      </p>

     
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="right2">
      <img src={saleImg} alt="Sales & Service Network" />
    </div>

  </div>
)}


        {active === "Mission & Vision" && (
  <div className="mission-vision-section">

    {/* Mission */}
    <h2 className="mv-title">Mission</h2>
    <p className="mv-text">
     To drive sustainable and profitable growth by consistently elevating product quality, manufacturing excellence, and service performance.
We achieve this through empowered employees, continuous skill development, world-class engineering practices, advanced manufacturing technologies, and long-term collaborations with customers, suppliers, and global partners.
Our mission is to deliver innovative, reliable, and high-precision solutions that enhance customer productivity while building enduring trust with every stakeholder.
    </p>

    <hr className="mv-line" />

    {/* Vision */}
    <h2 className="mv-title">Vision</h2>
    <p className="mv-text">
    To become the world’s most trusted and preferred supplier of powertrain and precision-engineered solutions — recognized for technological leadership, manufacturing expertise, and customer-centric innovation.
We aim to create sustainable, long-term value for our customers, employees, stakeholders, and partners by delivering excellence in engineering, ensuring operational efficiency, and embracing future-ready technologies that shape the next generation of manufacturing.
    </p>

    <hr className="mv-line" />

    {/* Core Values */}
    <h2 className="mv-title">Core Values</h2>

    <table className="mv-table">
      <thead>
        <tr>
          <th>Value</th>
          <th>Definition</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><b>Integrity</b></td>
          <td>Transparency and honesty in everything we do</td>
        </tr>

        <tr>
          <td><b>Excellence</b></td>
          <td>Commitment to delivering world-class quality</td>
        </tr>

        <tr>
          <td><b>Responsibility</b></td>
          <td>Accountability toward society and the environment</td>
        </tr>

        <tr>
          <td><b>Respect</b></td>
          <td>Treating customers, partners, and employees with dignity</td>
        </tr>
      </tbody>
    </table>

  </div>
)}

      </div>
    </>
  );
}

import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/products/pro/Turning/SC20.png";
import R1 from "../../assets/products/pro/Turning/SC-12.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Turning/SC5XL.png";
import R3 from "../../assets/products/pro/Turning/SC6T.png";
import R4 from "../../assets/products/pro/Turning/SC9N.png";
import R5 from "../../assets/products/pro/Turning/SC-12.png";
import R6 from "../../assets/products/pro/Turning/SC20.png";
import A15Catalogue from "../../assets/Catalogue/Turning/SC25.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function SC2530004000500060008000() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="SC 25-3000/4000/5000/6000/8000"
      badge="CNC Turning"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
  "True slant bed large CNC lathe",
  "Workholding Ø300 / Ø500 / φ600",
  "Axes with precision LM  ways",
  "Turret – EM / Hydraulic 8/12 station",
  "Turn tool 25×25 & Bore tool Ø40",
  "Power - 18.5 / 22 kW (cont) / p series",
  "Latest fanuc / Siemens control systems",
  "ABC - 3000 / 4000 / 5000",
  "‘C’ axis, Y axis  & Live tools option",
]}
    specs={[
     { name: "Chuck Size", unit: "mm", value: "Ø600" },

  { name: "Spindle Bore", unit: "mm", value: "Ø600×3J / Ø800×3J" },

  { 
    name: "Max Job Length", 
    unit: "mm", 
    value: "3000 / 4000 / 5000" 
  },

  { 
    name: "Spindle Nose", 
    unit: "-", 
    value: "A2-15 (240)" 
  },

  { 
    name: "Spindle Power", 
    unit: "kW", 
    value: "18.5/22P, 22/30P" 
  },

  { 
    name: "Strokes (X / Z)", 
    unit: "mm", 
    value: "X=400, Z=1000 / 1500 / 2000 / 3000 / 4000 / 5000" 
  },

  { name: "Turret", unit: "-", value: "8 / 12 Station" },

  { 
    name: "Tool Size (Turning / Boring)", 
    unit: "mm", 
    value: "32×32 / Ø50" 
  },

  { name: "Max Turning Dia", unit: "mm", value: "Ø150 / 110" },

  { name: "Tailstock Center", unit: "MT", value: "MT-6" },

  { name: "Coolant / Hyd / Lub", unit: "litres", value: "200* / 40 / 3" }
]}

 applications={[
  "Ideal for producing small to medium precision turned components with consistent accuracy",
  "Perfect for automotive parts such as pins, bushes, shafts, fasteners and other critical turned items",
  "Widely used across electrical, electronics, hardware, plumbing and fluid-control industries",
  "Best suited for high-volume mass production of components requiring drilling, threading, slotting and turning",
  "Supports high-speed, continuous operation for efficient large-batch manufacturing",
  "Well-suited for manufacturing connector pins, valve components, spacers, sleeves and various custom cylindrical parts",
]}

      related={[
         { title: "SC-12N", image: R5 },
        { title: "SC-5/X5L", image: R1 },
        { title: "SC-7NS", image: R2 },
          { title: "SC-8N/9N", image: R3 },
          { title: "SC-12N", image: R4 },
         
          { title: "SC-14", image: R6 },
      ]}
    />
        </>
  );
}

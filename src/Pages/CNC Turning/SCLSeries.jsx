import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/products/pro/Turning/SC-12.png";
import R1 from "../../assets/products/pro/Turning/SC-12.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Turning/SC5XL.png";
import R3 from "../../assets/products/pro/Turning/SC6T.png";
import R4 from "../../assets/products/pro/Turning/SC9N.png";
import R5 from "../../assets/products/pro/Turning/SC-12.png";
import R6 from "../../assets/products/pro/Turning/SC20.png";
import A15Catalogue from "../../assets/Catalogue/Turning/SC-L.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function SCLSeries() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="SC-L Series"
      badge="CNC Turning"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
   "True slant bed  CNC lathe",
  "Workholding Ø300 / Ø400",
  "Axes with precision LM  ways",
  "Turret – EM / Hydraulic 8/12 station",
  "Turn tool 25×25 & Bore tool Ø40",
  "Power - 11 / 18.5 kW (cont)",
  "Latest fanuc / Siemens control systems",
  "ABC - 1000 / 1500",
  "‘C’ axis, Y axis  & Live tools option",
]}
    specs={[
      { name: "Machine Type", unit: "-", value: "True slant bed CNC lathe" },

  { name: "Workholding Capacity", unit: "mm", value: "Ø300 / Ø400" },

  { name: "Axes", unit: "-", value: "Precision LM ways" },

  { name: "Turret", unit: "-", value: "EM / Hydraulic – 8 / 12 station" },

  { 
    name: "Tool Size", 
    unit: "mm", 
    value: "Turning: 25×25, Boring: Ø40" 
  },

  { name: "Power", unit: "kW", value: "11 / 18.5 (continuous)" },

  { name: "Control Systems", unit: "-", value: "Fanuc / Siemens" },

  { name: "ABC (Bed Length Options)", unit: "mm", value: "1000 / 1500" },

  { 
    name: "Optional Features", 
    unit: "-", 
    value: "C-axis, Y-axis & Live tools option" 
  }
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

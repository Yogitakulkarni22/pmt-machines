import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/products/pro/Turning/SC9N.png";
import R1 from "../../assets/products/pro/Turning/SC-12.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Turning/SC5XL.png";
import R3 from "../../assets/products/pro/Turning/SC6T.png";
import R4 from "../../assets/products/pro/Turning/SC9N.png";
import R5 from "../../assets/products/pro/Turning/SC-12.png";
import R6 from "../../assets/products/pro/Turning/SC20.png";
import A15Catalogue from "../../assets/Catalogue/Turning/SC-7Ns.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function SC8N9N() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="SC-8N/9N"
      badge="CNC Turning"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
 "True slant bed small CNC lathe",
  "Workholding Ø200 / Ø250",
  "Axes with precision LM ways",
  "Turret – EM / Hydraulic",
  "Turn tool 25×25 & Bore tool Ø40",
  "Power - 7.5 / 11 kW (cont)",
  "Latest fanuc / Siemens control systems",
  "ABC - 400 / 700",
  "‘C’ axis, Y axis  & Live tools option",
]}
    specs={[
    { name: "Chuck Size", unit: "mm", value: "Ø200 / Ø250" },

  { name: "Spindle Bore", unit: "mm", value: "Ø200×3J / Ø250×3J" },

  { name: "Max Job Length", unit: "mm", value: "350 / 500 / 600" },

  { name: "Spindle Nose", unit: "-", value: "A2-6 (90) / A2-6 (110)" },

  { name: "Spindle Power", unit: "kW", value: "7.5 / 11, 11 / 15" },

  { name: "Strokes (X / Z)", unit: "mm", value: "X=170, Z=400 / 650" },

  { name: "Turret", unit: "-", value: "8 Station" },

  { name: "Turning / Boring Tool Size", unit: "mm", value: "25×25 / Ø40" },

  { name: "Max Turning Dia", unit: "mm", value: "Ø80 / 100" },

  { name: "Tailstock Center", unit: "MT", value: "MT-4" },

  { name: "Coolant / Hyd / Lub", unit: "litres", value: "100 / 40 / 3" }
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

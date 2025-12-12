import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/Turning/GT2A.png";
import R1 from "../../assets/products/pro/Turning/SC-12.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Turning/SC5XL.png";
import R3 from "../../assets/products/pro/Turning/SC6T.png";
import R4 from "../../assets/products/pro/Turning/SC9N.png";
import R5 from "../../assets/products/pro/Turning/SC-12.png";
import R6 from "../../assets/products/pro/Turning/SC20.png";
import A15Catalogue from "../../assets/Catalogue/Turning/GT.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function GT253242() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="GT-25/32/42"
      badge="CNC Turning"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
  "Linear tool block compact CNC Lathe",
  "Bar working Ø25, Ø32, Ø42 & Ø60 mm",
  "Bar feeding & Autoloading options",
  "‘C’ axis & Live tools option",
  "Latest Fanuc / Siemens control systems",
  "Power - 3.7/5.5 kW",
  "Brass to SS material components",
  "Fittings, bar work, small parts",
]}
    specs={[
  { name: "Max Turn Dia", unit: "mm", value: "25 / 32 / 42 mm bar" },
  { name: "Max chuck size", unit: "mm", value: "Collet 25 / 32 / 42" },
  { name: "Max job length", unit: "mm", value: "70" },

  { name: "Spindle nose", unit: "-", value: "Collet built-in" },

  { name: "Spindle Power", unit: "kW", value: "3.7 / 5.5 or 5.5 / 7.5" },

  { name: "Strokes X / Z", unit: "mm", value: "X=400, Z=250" },

  { name: "Turret / LT", unit: "-", value: "Linear Tools – 5 to 7 nos" },

  { name: "Turn / Boring tool size", unit: "mm", value: "20×20 / Ø32" },

  { name: "Tailstock – Quill / stroke", unit: "mm", value: "-" },
  { name: "Tailstock center – size", unit: "MT", value: "-" },

  { name: "Coolant / Hyd / Lub", unit: "litres", value: "80 / 35 / 3" }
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

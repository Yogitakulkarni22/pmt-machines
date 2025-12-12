import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/pro1.png";
import R1 from "../../assets/products/A15-25.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/A42-60.png";
import R3 from "../../assets/products/A60.png";
import R4 from "../../assets/products/TD26.png";
import R5 from "../../assets/products/TD36.png";
import R6 from "../../assets/products/THU-25.png";
import A15Catalogue from "../../assets/Catalogue/A15.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function TD36() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="TD-36"
      badge="Automat"
      mainImage={pro1}
      catalogue={A15Catalogue}  
   description={[
  "Single Spindle compact cam operated lathe machine",
  "Bar working Ø26, Ø36,higher speed",
  "Bar feeding & Autoloading options",
  "more distance between guide bars",
  "four and six position Turret",
  "Power - 1.5/2.2 kW",
  "Brass to SS material components",
  "Fittings, bar work, small parts",
]}
specs={[
  { name: "BAR CAPACITY", unit: "ROUND", value: "26/36" },
  { name: "BAR CAPACITY", unit: "HEX", value: "22/30" },
  { name: "BAR CAPACITY", unit: "SQUARE", value: "18/25" },

  { name: "MAX. TURNING LENGTH", unit: "MM", value: "70" },

  { name: "SPINDLE MOTOR", unit: "KW", value: "1.5/2.2" },

  { name: "SPINDLE SPEED", unit: "RPM", value: "400/5000" },

  { name: "FEED MOTOR", unit: "KW", value: "0.37/0.9" },

  { name: "PRODUCTION RATE", unit: "Pcs/h", value: "15/1882" },

  { name: "SLIDES STROKES", unit: "CROSS", value: "35" },
  { name: "SLIDES STROKES", unit: "VERTICAL", value: "35" },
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
         { title: "TD36", image: R5 },
        { title: "A25", image: R1 },
        { title: "A42", image: R2 },
          { title: "A60", image: R3 },
          { title: "TD26", image: R4 },
         
          { title: "THU-25", image: R6 },
      ]}
    />
        </>
  );
}

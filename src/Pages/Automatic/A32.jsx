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
export default function A32() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="A-32"
      badge="Automat"
      mainImage={pro1}
      catalogue={A15Catalogue}  
      description={[
  "Single Spindle compact cam operated lathe machine",
  "Bar working Ø15 Ø25, Ø32, Ø42 & Ø60 mm",
  "Bar feeding & Autoloading options for economical mass production of turned parts",
  "four position Turret",
  "Power - 1.2/2.8 kw",
  "Brass to SS material components",
  "Fittings, bar work, small parts",
]}
specs={[
 { name: "BAR CAPACITY", unit: "ROUND", value: "15/25/32" },
  { name: "BAR CAPACITY", unit: "HEX", value: "12/22/26" },
  { name: "BAR CAPACITY", unit: "SQUARE", value: "10/18/21" },

  { name: "MAX. TURNING LENGTH", unit: "MM", value: "70" },

  { name: "SPINDLE MOTOR", unit: "KW", value: "1.2/1.6" },
  { name: "SPINDLE SPEED", unit: "RPM", value: "550/4000" },
  { name: "FEED MOTOR", unit: "KW", value: "0.37" },

  { name: "PRODUCTION RATE", unit: "Pcs/h", value: "28–2100" },

  { name: "SLIDES STROKES", unit: "CROSS", value: "22" },
  { name: "SLIDES STROKES", unit: "VERTICAL", value: "22" },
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

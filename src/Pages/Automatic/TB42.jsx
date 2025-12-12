import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/Automat/TB42.png";
import R1 from "../../assets/products/A15-25.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/A42-60.png";
import R3 from "../../assets/products/A60.png";
import R4 from "../../assets/products/TD26.png";
import R5 from "../../assets/products/TD36.png";
import R6 from "../../assets/products/THU-25.png";
import A15Catalogue from "../../assets/Catalogue/A15.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function TB42() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="TB-42"
      badge="Automat"
      mainImage={pro1}
      catalogue={A15Catalogue}  
      description={[
  "Single Spindle compact cam operated lathe machine",
  "Bar workingØ42, Ø60,higher speed",
  "Bar feeding & Autoloading options",
  "strong and heavy duty production suitable",
  "four and six position Turret",
  "Power - 2.9/4.3 kW",
  "Brass to SS material components",
  "Fittings, bar work, small parts",
]}
specs={[
    { name: "BAR CAPACITY", unit: "ROUND", value: "42/60" },
  { name: "BAR CAPACITY", unit: "HEX", value: "36/52" },
  { name: "BAR CAPACITY", unit: "SQUARE", value: "29/42" },

  { name: "MAX. TURNING LENGTH", unit: "MM", value: "100" },

  { name: "SPINDLE MOTOR", unit: "KW", value: "2.9/4.3" },

  { name: "SPINDLE SPEED", unit: "RPM", value: "160/2000" },

  { name: "FEED MOTOR", unit: "KW", value: "0.35/0.55" },

  { name: "PRODUCTION RATE", unit: "Pcs/h", value: "10/1000" },

  { name: "SLIDES STROKES", unit: "CROSS", value: "40" },
  { name: "SLIDES STROKES", unit: "VERTICAL", value: "40" },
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

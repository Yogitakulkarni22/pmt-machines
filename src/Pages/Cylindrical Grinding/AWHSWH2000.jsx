import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/products/pro/Grinding/External_Grinding/AWH-2000.png";
import R1 from "../../assets/products/pro/Grinding/External_Grinding/AWH-400E.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Grinding/External_Grinding/AWH-600.png";
import R3 from "../../assets/products/pro/Grinding/External_Grinding/AWH-1000.png";
import R4 from "../../assets/products/pro/Grinding/External_Grinding/AWH-1500.png";
import R5 from "../../assets/products/pro/Grinding/External_Grinding/AWH-2000.png";
import R6 from "../../assets/products/pro/Grinding/External_Grinding/ZX.png";
import A15Catalogue from "../../assets/Catalogue/Gem200.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function AWHSWH2000() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="AWH/SWH-2000"
      badge="Cylindrical Grinding"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
 "1) Compact 2 Axis, Single Spindle External Grinding machine",
  "2) External O.D. grinding capacity - Ø150x400mm Length",
  "Ø300x600mm Length",
  "Ø300x1000mm Length",
  "Ø300x1500mm Length",
  "Ø400x2000mm Length",
  "3) Suitable for Grinding External O.D. & Face based on Component configuration",
  "4) Latest Fanuc / Siemens control systems",
  "5 )Suitable for Grinding",
  "Automotive Components",
  "White Goods",
  "Pumps & Motors",
  "Pharma",
  "Aerospace",
  "Hydraulic",
  "General Engineering",
]}
    specs={[
    { name: "Max Grinding Length", unit: "mm", value: "2000" },
  { name: "Max weight of component", unit: "kg", value: "300" },
  { name: "Size of wheel (OD × ID)", unit: "mm", value: "Ø600 × Ø203.2" },
  { name: "Max width of wheel", unit: "mm", value: "120" },
  { name: "Spindle Motor Power", unit: "kW", value: "18.5 / 22" },
  { name: "Grinding speed", unit: "m/sec", value: "45" }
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
       
        { title: "AWH-400E", image: R1 },
        { title: "AWH-600", image: R2 },
          { title: "AWH-1000", image: R3 },
          { title: "AWH-1500", image: R4 },
           { title: "AWH-2000", image: R5 },
          { title: "ZX", image: R6 },
      ]}
    />
        </>
  );
}

import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import R1 from "../../assets/Products/pro/VTL/VTL.png";
import R2 from "../../assets/Products/pro/VTL/VTL.png";
import R3 from "../../assets/Products/pro/VTL/VTL.png";
import R4 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import R5 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import R6 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import A15Catalogue from "../../assets/Catalogue/VGC.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function VG1000() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="VG-1000"
      badge="CNC Vertical Grinding"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
    "Vertical CNC Grinding",
  "Table Dia - 800 mm",
  "Max Swing - 1000 mm",
  "Max Component Height- 400 mm",
  "Table Drive power -18.5/22 kW",
  "Table Speed- 6-250 rpm",
  "Stroke of cross axis- 750 mm",
  "Vertical Spindle Vertical Stroke - 300 mm",
  "Grinding wheel Dia. - 80 to 250mm",
  "Spindle taper- BT50",
  "Latest Fanuc / Siemens control systems"
]}
    specs={[
  { name: "Table Dia", unit: "mm", value: "1000" },
  { name: "Grinding ID / OD", unit: "mm", value: "Ø100 / Ø1000" },
  { name: "Job Weight", unit: "kg", value: "2000" },
  { name: "Hob Height", unit: "mm", value: "500" },
  { name: "Grinding Depth", unit: "mm", value: "300" },
  { name: "Spindle Speed", unit: "rpm", value: "8000" },
  { name: "Z-axis Stroke", unit: "mm", value: "600" },
  { name: "X-Stroke", unit: "mm", value: "1000" },
  { name: "Quill Pocket Size", unit: "-", value: "BT-50" },
  { name: "Table Spindle Power", unit: "kW", value: "22 / 30 P" },
  { name: "Dresser Type", unit: "-", value: "Blade type" }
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
         { title: "VC-1000", image: R5 },
        { title: "VC-1600", image: R1 },
        { title: "VC-2000", image: R2 },
          { title: "VC-3000", image: R3 },
          { title: "VG-800", image: R4 },
         
          { title: "VG-1000", image: R6 },
      ]}
    />
        </>
  );
}

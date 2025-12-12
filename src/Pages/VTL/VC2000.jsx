import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/VTL/VTL.png";
import R1 from "../../assets/Products/pro/VTL/VTL.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/Products/pro/VTL/VTL.png";
import R3 from "../../assets/Products/pro/VTL/VTL.png";
import R4 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import R5 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import R6 from "../../assets/Products/pro/Vertical_Grinding/2.png";
import A15Catalogue from "../../assets/Catalogue/A15.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function VC2000() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="VC-2000"
      badge="CNC Vertical Turning"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
 "Vertical CNC Lathe",
  "Table Dia - 2000 mm",
  "Max Swing - 2500 mm",
  "Max Component Height- 1200 mm",
  "Table Drive power -60/75 kW",
  "Table Speed- 6-120 rpm",
  "Stroke of cross axis- 2500 mm",
  "Vertical Stroke of RAM- 1200 mm",
  "RAM/Size- 250×250 / 300×300",
  "Spindle taper- BT50",
  "Latest Fanuc / Siemens control systems",
  "ATC- 12 Station- BT50",
  "Turn tool 40×40 & Bore tool Ø50",
  "‘C’ axis & Live tools option",
  "Hydraulic Chuck option",
  "W axis option"
]}
    specs={[
   { name: "Table Dia", unit: "mm", value: "2000" },
  { name: "Turning Dia", unit: "mm", value: "2500" },
  { name: "Job Weight", unit: "kg", value: "10000" },
  { name: "Hob Height", unit: "mm", value: "1000 / 1500" },
  { name: "Ram Size", unit: "mm", value: "250×250, 300×300" },
  { name: "Ram Stroke", unit: "mm", value: "1000 / 1200 / 1500" },
  { name: "X-Stroke", unit: "mm", value: "2500" },
  { name: "Tool Pocket Size", unit: "-", value: "BT-50" },
  { name: "Spindle Power", unit: "kW", value: "60 / 75" },
  { name: "ATC", unit: "-", value: "12 station" },
  { name: "Turn Mill", unit: "-", value: "YES" }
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

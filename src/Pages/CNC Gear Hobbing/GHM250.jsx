import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import R1 from "../../assets/Products/pro/Gear_Hobbing/GCM200.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import R3 from "../../assets/Products/pro/Gear_Hobbing/GHM250(HS).png";
import R4 from "../../assets/Products/pro/Gear_Hobbing/GSM250.png";
import R5 from "../../assets/Products/pro/Gear_Hobbing/p-254.png";
import A15Catalogue from "../../assets/Catalogue/Hobbing/GHM250(HS).pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function GHM250() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="GHM-250"
      badge="CNC Gear Hobbing"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
  "Electronic Gearbox (EGB)",
  "Spur hydrostatic guide",
  "Tilting column 0-15 Deg.",
  "Helical Hydrostatic Guide"
]}
    specs={[
 { name: "Maximum Work Diameter", unit: "mm", value: "250" },
  { name: "Maximum Module", unit: "mm", value: "5" },
  { name: "Spindle Diameter (Outer / Inner)", unit: "mm", value: "90 / 55" },
  { name: "Stroke Position Range", unit: "mm", value: "75" },
  { 
    name: "Spindle Stroke Range (Minimum / Maximum)", 
    unit: "Stroke/min", 
    value: "180 × 1200" 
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
            
             { title: "GCM-200", image: R1 },
             { title: "GHM-250", image: R2 },
               { title: "GHM-250(HS)", image: R3 },
               { title: "GSM-250", image: R4 },
                { title: "p-254", image: R5 },
              
           ]}
    />
        </>
  );
}

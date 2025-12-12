import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/Products/pro/Gear_Hobbing/GCM200.png";
import R1 from "../../assets/Products/pro/Gear_Hobbing/GCM200.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import R3 from "../../assets/Products/pro/Gear_Hobbing/GHM250(HS).png";
import R4 from "../../assets/Products/pro/Gear_Hobbing/GSM250.png";
import R5 from "../../assets/Products/pro/Gear_Hobbing/p-254.png";
import A15Catalogue from "../../assets/Catalogue/Hobbing/GHM250(HS).pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function GHM250HS() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="GHM-250(HS)"
      badge="CNC Gear Hobbing"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
   "Machine with direct drive to hob and table",
  "Girgiad casting bed with thermal stability",
  "Continuous path CNC for 6 Axis",
  "Automatic Hob head swivel",
  "Hob arbor quick clamping device",
  "Automatic Hob shifting"
]}
    specs={[
     { name: "Maximum Work Diameter", unit: "mm", value: "250" },
  { name: "Maximum Module", unit: "mm", value: "6" },
  { name: "Radial Traverse (X-axis) Min/Max", unit: "mm", value: "25 / 225" },
  { name: "Axial Traverse (Z-axis) Min/Max", unit: "mm", value: "150 / 450" },
  { name: "Hob Dimensions (Dia × Length)", unit: "mm", value: "Ø130 × 180L" }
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

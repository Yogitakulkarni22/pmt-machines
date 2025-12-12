import React from "react";
import ProductPage from "../../Components/ProductPage";

import pro1 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGT300.png";
import R1 from "../../assets/products/pro/Grinding/Internal_Grinding/FIG100.png";
// import R2 from "../../assets/products/01.png";
import R2 from "../../assets/products/pro/Grinding/Internal_Grinding/FIG200.png";
import R3 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGE_150.png";
import R4 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGE2X2100.png";
import R5 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGE50.png";
import R6 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGE150.png";
import R7 from "../../assets/products/pro/Grinding/Internal_Grinding/FIGT300.png";
import A15Catalogue from "../../assets/Catalogue/FIGT200-300.pdf";


import BlackHeader from "../../Components/BlackHeader";
export default function FIGT200300() {
  return (
    <>
    <BlackHeader/>

    <ProductPage
      title="FIGT-200/300"
      badge="Cylindrical Grinding"
      mainImage={pro1}
      catalogue={A15Catalogue}  
description={[
  "1) Compact 4 Axis, 4 Spindle Bore, Face, O.D. Grinding machine",
  "2) Bore grinding capacity",
  "- Ø200 x 80 / Ø300 x 80 Based on component configuration",
  "3) Suitable for Grinding",
  "Bore + Front Face & Back Face",
  "or",
  "Bore + Face + External O.D. Grinding operation based on Component configuration",
  "4) Latest Fanuc / Siemens control systems",
  "5 )Suitable for Grinding",
  "Automotive Components",
  "White Goods",
  "Cutting Tools",
  "Pumps & Motors",
  "Pharma",
  "Aerospace",
  "Hydraulic",
  "General Engineering",
]}
    specs={[
   { name: "No. of CNC controlled axis", unit: "No", value: "2" },
  { name: "Grinding bore dia. Max", unit: "kg", value: "200" },
  { name: "Grinding Depth, Max", unit: "mm", value: "150" },
  { name: "Workhead Nose / Chuck Dia", unit: "mm", value: "A2-15 / Ø500" }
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
       
        { title: "FIG 100", image: R1 },
        { title: "FIG 200", image: R2 },
          { title: "FIGE 150", image: R3 },
          { title: "FIGE 2X2-100", image: R4 },
           { title: "FIGE 50", image: R5 },
          { title: "FIGE 150", image: R6 },
          { title: "FIGT 300", image: R7 },
      ]}
    />
        </>
  );
}

import React from "react";
import "./MachineCategoryScroller.css";
import img1 from "../assets/Products/pro/Automat/A-25.png";
import img2 from "../assets/Products/pro/Grinding/External_Grinding/AWH-2000.png";
import img3 from "../assets/Products/pro/Grinding/Internal_Grinding/FIG50.png";
import img4 from "../assets/Products/pro/Turning/Turning_Large.png";
import img5 from "../assets/Products/pro/VTL/VTL.png";
import img6 from "../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import img7 from "../assets/Products/pro/Grinding/Surface_Grinding/SG_84.png";
import img8 from "../assets/Products/pro/SPM/DHTM_01.png";

export default function MachineCategoryScroller() {
  const items = [
    {
      img: img1,
      title: "Automatic",
      subtitle: "Automatic Lathe",
    },
    {
      img: img2,
      title: "Cylindrical Grinding",
      subtitle: "External Grinder",
    },
    {
      img: img3,
      title: "Internal Grinding",
      subtitle: "Internal Grinder",
    },
    {
      img: img4,
      title: "CNC Turning",
      subtitle: "CNC Turning Center",
    },
    {
      img: img5,
      title: "VTL",
      subtitle: "Vertical Turning Lathe",
    },
     {
      img: img6,
      title: "Gear Hobbing",
      subtitle: "Gear Hobbing Machine",
    },
     {
      img: img7,
      title: "Surface Grinding",
      subtitle: "Surface Grinder",
    },
     {
      img: img8,
      title: "SPM",
      subtitle: "Special Purpose Machine",
    },
  ];

  return (
    <div className="scroll-wrapper">
      <div className="scroll-container">
        {[...items, ...items].map((item, index) => (
          <div className="scroll-item" key={index}>
            <div className="glass-bg">
              <img src={item.img} alt="" className="machine-img" />

              <div className="text-box">
                <p className="title">{item.title}</p>
                <p className="subtitle">{item.subtitle}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

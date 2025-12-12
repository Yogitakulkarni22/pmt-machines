import React from "react";
import "./homeproducts.css";

/* ===== IMPORT IMAGES FROM pro FOLDER ===== */
import pro1 from "../assets/Products/pro/Turning/Turning_Large.png";
import pro2 from "../assets/Products/pro/Turning/Turning_Samll.png";
import pro3 from "../assets/Products/pro/VTL/VTL.png";
import pro4 from "../assets/Products/pro/Grinding/Internal_Grinding/FIGE_150.png";
import pro5 from "../assets/Products/pro/Grinding/External_Grinding/AWH-2000.png";
import pro6 from "../assets/Products/pro/Grinding/Surface_Grinding/SG_84.png";
import pro7 from "../assets/Products/pro/Vertical_Grinding/Vertical_Grinding.png";
import pro8 from "../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import pro9 from "../assets/Products/pro/Automat/A-25.png";
import pro10 from "../assets/Products/pro/SPM/DHTM_01.png";
import pro11 from "../assets/Products/pro/Auto_Loading/Auto_loading.png";
import pro12 from "../assets/Products/pro/Rebuld/Rebuld.png";
/* ========================================= */

export default function Products() {
  const products = [
    {
      title: "Turning Large",
      sub: "Large turning CNC lathes Flat/Slant bed machines are suitable for shafts / rotors/ rollers for heavy engineering and the energy sector",
      img: pro1,
    },
    {
      title: "Turning Small",
      sub: "Small compact slant bed lathes are suitable across the industries for production parts of automobile/defense etc...",
      img: pro2,
    },
    {
      title: "Vertical Lathe",
      sub: "Vertical turning lathes are for heavy parts with turning and turning mill operations.  Suitable for heavy flanges. Valve body, pump housings",
      img: pro3,
    },
    {
      title: "Internal Grinding",
      sub: "Ideal for precision finishing of internal surfaces such as bores, sleeves, and cylindrical cavities.",
      img: pro4,
    },
    {
      title: "External Grinding",
      sub: "Ideal for precision finishing of external surfaces such as shafts, rollers, and cylindrical profiles. ",
      img: pro5,
    },
    {
      title: "Surface Grinding",
      sub: "Ideal for precision finishing of flat surfaces such as plates, blocks, and tooling components.",
      img: pro6,
    },
    {
      title: "Vertical Grinding",
      sub: "Ideal for precision grinding of large, heavy components with vertical orientation, such as rings, discs, and turbine parts",
      img: pro7,
    },
    {
      title: "Gear Hobbing",
      sub: "Ideal for precision cutting of gears such as spur, helical, and splined profiles",
      img: pro8,
    },
     {
      title: "Automat",
      sub: "Cam-operated single-spindle multislide automats with a variety of attachments are a cost-effective machine across all industrial parts, mostly from bar work ",
      img: pro9,
    },
    {
      title: "SPM",
      sub: "Special-purpose machines are built as per enquiry when a user fails to get a machine in the market. At PMT, we have built several variety of these customer-specific ",
      img: pro10,
    },
    {
      title: "Autoloading",
      sub: "Automation is the current demand of industries as part of cost cutting, productivity, and consistency",
      img: pro11,
    },
     {
      title: "Rebulit",
      sub: "Precision and challenging Machines, which are difficult to use due to wear and tear, require refurbishing and restoring their performance.",
      img: pro12,
    }
  ];

  return (
    <section className="products-section">
      <h2 className="products-title">Our Products & Services</h2>

      <div className="products-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="product-img">
<img 
  src={p.img} 
  alt={p.title} 
  className={(i === 1 || i === 7 || i === 3 || i === 5) ? "small-height-img" : ""}
/>

</div>


            <div className="product-content">
              <h3>{p.title}</h3>
              <p>{p.sub}</p>

              <div className="product-btns">
                <button className="btn brochure-btn">Brochure</button>
                <button className="btn explore-btn1">Explore</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

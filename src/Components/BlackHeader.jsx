import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./BlackHeader.css";

/* ---------- IMAGE IMPORTS ---------- */
import A15 from "../assets/Products/A15-25.png";
import A25 from "../assets/Products/A25.png";
import A23 from "../assets/Products/A15-25.png";
import A42 from "../assets/Products/A42-60.png";
import A60 from "../assets/Products/A60.png";
import TD26 from "../assets/Products/TD26.png";
import TD36 from "../assets/Products/TD36.png";
import TB42 from "../assets/Products/TB60.png";
import TB60 from "../assets/Products/TB60.png";
import THU25 from "../assets/Products/THU-25.png";
import THU32 from "../assets/Products/THU-25.png";
import THU42 from "../assets/Products/THU-25.png";

import AWH200 from "../assets/Products/AWH200.png";
import AWH400 from "../assets/Products/AWH400.png";
import AWH600 from "../assets/Products/AWH600.png";
import AWH1000 from "../assets/Products/AWH1000.png";
import AWH1500 from "../assets/Products/AWH1500.png";
import AWH2000 from "../assets/Products/AWH200.png";
import ZX2000 from "../assets/Products/ZXS2500.png";

import FIG50 from "../assets/Products/FIG50.png";
import FIG100 from "../assets/Products/FIG100.png";
import FIG200 from "../assets/Products/FIG200.png";

import FIGE100 from "../assets/Products/FIGE 2x2100.png";
import FIGE150 from "../assets/Products/FIGE2x2.png";
import FIGE150Single from "../assets/Products/FIGE150.png";
import FIGT300 from "../assets/Products/FIGT300.png";

import GTSeries from "../assets/Products/GT2A.png";

import Supercut5N6N from "../assets/Products/SUPERCUT789.png";
import Supercut7N from "../assets/Products/SUPERCUT789.png";
import Supercut8N9N from "../assets/Products/SUPERCUT789.png";
import Supercut10N from "../assets/Products/SUPERCUT789.png";
import Supercut12N from "../assets/Products/Supercut-14.png";

import SupercutLSeries from "../assets/Products/supercut25.png";
import Supercut14 from "../assets/Products/Supercut-14.png";
import Supercut25 from "../assets/Products/supercut25.png";

import VC1000 from "../assets/Products/pro/Turning/Turning_Large.png";
import VC1600 from "../assets/Products/pro/Turning/Turning_Samll.png";
import VC2000 from "../assets/Products/pro/Turning/Turning_Large.png";
import VC3000 from "../assets/Products/pro/Turning/Turning_Samll.png";

import VC800 from "../assets/Products/pro/Vertical_Grinding/Vertical_Grinding.png";
import VC1200 from "../assets/Products/pro/Vertical_Grinding/Vertical_Grinding.png";
import VC1250 from "../assets/Products/pro/Vertical_Grinding/Vertical_Grinding.png";

import CAMMill4A from "../assets/Products/VTL.png";

import Supercut25_SPM from "../assets/Products/SUPERCUT-25.png";
import GearHobbing from "../assets/Products/pro/Gear_Hobbing/GHM_250.png";
import DHTM from "../assets/Products/SUPERCUT-25.png";
import P254 from "../assets/Products/SUPERCUT-25.png";
import GSM250 from "../assets/Products/GSM250.png";
import GCM200 from "../assets/Products/GCM200.png";

import SG4252 from "../assets/Products/01.png";
import SG435363 from "../assets/Products/02.png";
import SG6484104 from "../assets/Products/03.png";
import SG105155205 from "../assets/Products/04.png";
import SG106156206 from "../assets/Products/05.png";
import SG107157207 from "../assets/Products/06.png";

export default function BlackHeader() {
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState("main");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const headerRef = useRef(null);

  /* =========== Preload images + outside click close =========== */
  useEffect(() => {
    const allImages = [];

    productCategories.forEach((cat) => {
      cat.items?.forEach((i) => allImages.push(i.img));
      cat.extraItems?.forEach((i) => allImages.push(i.img));
      cat.extraItems3?.forEach((i) => allImages.push(i.img));
      cat.extraItems4?.forEach((i) => allImages.push(i.img));
    });

    allImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const handler = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  /* ---------------- ABOUT LINKS ---------------- */
  const aboutLinks = [
    "Company Profile",
    "Leadership",
    "Awards & Recognition",
    "Our Certificates",
  ];

  /* ---------------- PRODUCT CATEGORIES ---------------- */
  const productCategories = [
    {
      title: "Automat",
      items: [
        { title: "A15", sub: "Automatic Lathe", img: A15 },
        { title: "A25", sub: "Automatic Lathe", img: A25 },
        { title: "A32", sub: "Automatic Lathe", img: A23 },
        { title: "A42", sub: "Automatic Lathe", img: A42 },
        { title: "A60", sub: "Automatic Lathe", img: A60 },
        { title: "TD-26", sub: "Tapping / Drilling", img: TD26 },
        { title: "TD-36", sub: "Tapping / Drilling", img: TD36 },
        { title: "TB-42", sub: "Turning Bar Machine", img: TB42 },
        { title: "TB-60", sub: "Turning Bar Machine", img: TB60 },
        { title: "TBH-60/80", sub: "Turning Bar Machine", img: TB60 },
        { title: "THU-25", sub: "Threading Machine", img: THU25 },
        { title: "THU-32", sub: "Threading Machine", img: THU32 },
        { title: "THU-42", sub: "Threading Machine", img: THU42 },
      ],
    },

    {
      title: "CNC Cylindrical Grinding",
      items: [
        { title: "GEM-200", sub: "External Grinder", img: AWH200 },
        { title: "AWH/SWH-400", sub: "External Grinder", img: AWH400 },
        { title: "AWH/SWH-600", sub: "External Grinder", img: AWH600 },
        { title: "AWH/SWH-1000", sub: "External Grinder", img: AWH1000 },
        { title: "AWH/SWH-1500", sub: "External Grinder", img: AWH1500 },
        { title: "AWH/SWH-2000", sub: "External Grinder", img: AWH2000 },
        { title: "ZX-3000", sub: "Heavy-Duty Grinder", img: ZX2000 },
        { title: "ZX-4000", sub: "Heavy-Duty Grinder", img: ZX2000 },
        { title: "ZX-5000", sub: "Heavy-Duty Grinder", img: ZX2000 },
        { title: "ZX-6000", sub: "Heavy-Duty Grinder", img: ZX2000 },
      ],
    },

    {
      title: "CNC Internal Grinding",
      items: [
        { title: "FIG-50", sub: "Internal Grinder", img: FIG50 },
        { title: "FIG-100", sub: "Internal Grinder", img: FIG100 },
        { title: "FIG-200", sub: "Internal Grinder", img: FIG200 },
        { title: "FIGE-2x2 100", sub: "Dual Spindle Grinder", img: FIGE100 },
        { title: "FIGE-2x2 150", sub: "Dual Spindle Grinder", img: FIGE150 },
        { title: "FIGE-50", sub: "Internal Grinder", img: FIGE150Single },
        { title: "FIGE-150", sub: "Internal Grinder", img: FIGE150Single },
        { title: "FIGT-200/300", sub: "Internal Grinder", img: FIGT300 },
      ],
    },

    {
      title: "CNC Turning",
      items: [
        { title: "GT-25/32/42", sub: "CNC Turning Center", img: GTSeries },
        { title: "SC-5/5XL/6N", sub: "CNC Turning Center", img: Supercut5N6N },
        { title: "SC-7NS", sub: "CNC Turning Center", img: Supercut7N },
        { title: "SC-8N/9N", sub: "CNC Turning Center", img: Supercut8N9N },
        { title: "SC-12N", sub: "CNC Turning Center", img: Supercut12N },
        { title: "SC-14", sub: "CNC Turning Center", img: Supercut10N },
        { title: "SC-L Series", sub: "CNC Turning Center", img: SupercutLSeries },
       ],
        extraTitle: "CNC Turning Heavy Duty",
            extraItems: [
              
              { title: "SC-20-3000/4000/5000", sub: "CNC Turning Center", img: Supercut14 },
              { title: "SC-25-3000/4000/5000/\n6000/8000", sub: "CNC Turning Center", img: Supercut25 },
            ],
    },

    {
      title: "CNC Vertical Turning",
      items: [
        { title: "VC-1000", sub: "Vertical Turning Lathe", img: VC1000 },
        { title: "VC-1600", sub: "Vertical Turning Lathe", img: VC1600 },
        { title: "VC-2000", sub: "Vertical Turning Lathe", img: VC2000 },
        { title: "VC-3000", sub: "Vertical Turning Lathe", img: VC3000 },
      ],
      extraTitle: "CNC Vertical Grinding",
      extraItems: [
        { title: "VG-800", sub: "SPM", img: VC800 },
        { title: "VG-1000", sub: "Custom Machine", img: VC1200 },
        { title: "VG-1250", sub: "SPM", img: VC1250 },
      ],
    },

    {
      title: "CNC Gear Hobbing",
      items: [
        { title: "P-254", sub: "Gear Hobbing Machine", img: GearHobbing },
        { title: "GHM-250", sub: "Gear Hobbing Machine", img: GearHobbing },
        { title: "GHM-250HS", sub: "Gear Hobbing Machine", img: GearHobbing },
        { title: "GHM-600", sub: "Gear Hobbing Machine", img: GearHobbing },
        { title: "GHM-1000", sub: "Gear Hobbing Machine", img: GearHobbing },
      ],
      extraTitle3: "CNC Gear Shaping",
      extraItems3: [
        { title: "GSM-250", sub: "Gear Hobbing Machine", img: GearHobbing },
      ],
      extraTitle4: "CNC Gear Chamfering",
      extraItems4: [
        { title: "GCM-200", sub: "Gear Hobbing Machine", img: GearHobbing },
      ],
    },

    {
      title: "CNC Surface Grinding",
      items: [
        { title: "SG 42/52", sub: "Surface Grinder", img: SG4252 },
        { title: "SG 43/53/63", sub: "Surface Grinder", img: SG435363 },
        { title: "SG 64/84/104", sub: "Surface Grinder", img: SG6484104 },
        { title: "SG 105/155/205", sub: "Surface Grinder", img: SG105155205 },
        { title: "SG 106/156/206", sub: "Surface Grinder", img: SG106156206 },
        { title: "SG 107/157/207", sub: "Surface Grinder", img: SG107157207 },
      ],
      extraTitle: "Surface Purpose Machine On Request",
      extraTitle1: "Autoloading On Request",
      extraTitle2: "Rebuild On Request",
    },
  ];

  /* ----------------- ARROW ICON ----------------- */
  const Arrow = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      className="bh-arrow-icon"
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );

  /* ----------------- MAIN RETURN ----------------- */
  return (
    <header
      className={`bh-header ${openMenu ? "bh-header-active" : ""} ${
        openMenu === "products" ? "bh-products-open" : ""
      }`}
      ref={headerRef}
    >
      <div className="bh-header-inner">

        {/* LOGO */}
        <div className="bh-header-logo">
          <Link to="/">
            <img src="./logo1.png" alt="PMT" />
          </Link>
        </div>

        {/* MOBILE ICON */}
        <div
          className="bh-mobile-icon"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <div className={`bh-bar ${mobileOpen ? "bh-open" : ""}`}></div>
          <div className={`bh-bar ${mobileOpen ? "bh-open" : ""}`}></div>
          <div className={`bh-bar ${mobileOpen ? "bh-open" : ""}`}></div>
        </div>

        {/* DESKTOP MENU */}
        <nav className="bh-nav">

          {/* ABOUT */}
          <div
            className="bh-nav-item"
            onMouseEnter={() => setOpenMenu("about")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <span className="bh-nav-text">About <Arrow /></span>

            {openMenu === "about" && (
              <div className="bh-big-panel">
                <div className="bh-panel-left">
                  Creating Excellence<br />Since 1961
                </div>

                <div className="bh-panel-right">
                  {aboutLinks.map((item, i) => (
                    <a key={i}>{item}</a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* PRODUCTS */}
          <div
            className="bh-nav-item"
            onMouseEnter={() => setOpenMenu("products")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <span className="bh-nav-text">Products <Arrow /></span>

            {openMenu === "products" && (
              <div className="bh-mega-menu">

                {productCategories.map((cat, i) => (
                  <div className="bh-mega-col" key={i}>

                    <h3 className="bh-mega-heading">{cat.title}</h3>

                    {/* MAIN ITEMS */}
                    {cat.items?.map((item, idx) => (
                      <div
                        className="bh-product-row"
                        key={idx}
                        onClick={() =>
                          navigate("/" + item.title.replace(/[-\s/]/g, ""))
                        }
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          onLoad={(e) => e.target.classList.add("loaded")}
                        />
                        <div>
                          <div className="bh-prod-title">{item.title}</div>
                          <div className="bh-prod-sub">{item.sub}</div>
                        </div>
                      </div>
                    ))}

                    {/* EXTRA TITLES */}
                    {cat.extraTitle && <h3 className="bh-mega-heading" style={{ marginTop: "20px" }}>{cat.extraTitle}</h3>}
                    {cat.extraTitle1 && <h3 className="bh-mega-heading">{cat.extraTitle1}</h3>}
                    {cat.extraTitle2 && <h3 className="bh-mega-heading">{cat.extraTitle2}</h3>}

                    {/* EXTRA ITEMS */}
                    {cat.extraItems?.map((item, idx) => (
                      <div
                        className="bh-product-row"
                        key={"ex-" + idx}
                        onClick={() =>
                          navigate("/" + item.title.replace(/[-\s/]/g, ""))
                        }
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          onLoad={(e) => e.target.classList.add("loaded")}
                        />
                        <div>
                          <div className="bh-prod-title">{item.title}</div>
                          <div className="bh-prod-sub">{item.sub}</div>
                        </div>
                      </div>
                    ))}

                    {/* EXTRA SECTION 3 */}
                    {cat.extraTitle3 && (
                      <h3 className="bh-mega-heading">{cat.extraTitle3}</h3>
                    )}

                    {cat.extraItems3?.map((item, idx) => (
                      <div
                        className="bh-product-row"
                        key={"ex3-" + idx}
                        onClick={() =>
                          navigate("/" + item.title.replace(/[-\s/]/g, ""))
                        }
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          onLoad={(e) => e.target.classList.add("loaded")}
                        />
                        <div>
                          <div className="bh-prod-title">{item.title}</div>
                          <div className="bh-prod-sub">{item.sub}</div>
                        </div>
                      </div>
                    ))}

                    {/* EXTRA SECTION 4 */}
                    {cat.extraTitle4 && (
                      <h3 className="bh-mega-heading">{cat.extraTitle4}</h3>
                    )}

                    {cat.extraItems4?.map((item, idx) => (
                      <div
                        className="bh-product-row"
                        key={"ex4-" + idx}
                        onClick={() =>
                          navigate("/" + item.title.replace(/[-\s/]/g, ""))
                        }
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          onLoad={(e) => e.target.classList.add("loaded")}
                        />
                        <div>
                          <div className="bh-prod-title">{item.title}</div>
                          <div className="bh-prod-sub">{item.sub}</div>
                        </div>
                      </div>
                    ))}

                  </div>
                ))}

              </div>
            )}
          </div>

          {/* LINKS */}
          <Link to="/jobwork" className="bh-nav-link">Job Work</Link>
          <a className="bh-nav-link">Careers</a>
          <button className="bh-contact-btn">Contact Us</button>
        </nav>
      </div>

      {/* ----------------- MOBILE DRAWER ----------------- */}
      <div className={`bh-mobile-drawer ${mobileOpen ? "bh-show" : ""}`}>

        <div className="bh-drawer-close" onClick={() => setMobileOpen(false)}>
          ×
        </div>

        {/* MAIN PANEL */}
        <div className={`bh-drawer-panel ${mobilePanel === "main" ? "bh-active" : ""}`}>
          <div className="bh-mobile-item" onClick={() => setMobilePanel("about")}>About</div>
          <div className="bh-mobile-item" onClick={() => setMobilePanel("categories")}>Products</div>
          <div className="bh-mobile-item">Job Work</div>
          <div className="bh-mobile-item">Careers</div>
          <button className="bh-mobile-contact-btn">Contact Us</button>
        </div>

        {/* ABOUT PANEL */}
        <div className={`bh-drawer-panel ${mobilePanel === "about" ? "bh-active" : ""}`}>
          <div className="bh-drawer-back" onClick={() => setMobilePanel("main")}>← Back</div>
          <h4 className="bh-drawer-title">About</h4>

          {aboutLinks.map((item, i) => (
            <div className="bh-mobile-sub" key={i}>{item}</div>
          ))}
        </div>

        {/* CATEGORY LIST */}
        <div className={`bh-drawer-panel ${mobilePanel === "categories" ? "bh-active" : ""}`}>
          <div className="bh-drawer-back" onClick={() => setMobilePanel("main")}>← Back</div>

          {productCategories.map((cat, i) => (
            <div
              className="bh-mobile-item"
              key={i}
              onClick={() => {
                setSelectedCategory(cat);
                setMobilePanel("items");
              }}
            >
              {cat.title}
            </div>
          ))}
        </div>

        {/* CATEGORY ITEMS PANEL */}
        <div className={`bh-drawer-panel ${mobilePanel === "items" ? "bh-active" : ""}`}>
          <div className="bh-drawer-back" onClick={() => setMobilePanel("categories")}>
            ← Back to Products
          </div>

          <h4 className="bh-drawer-title">{selectedCategory?.title}</h4>

          {selectedCategory?.items?.map((item, index) => (
            <div
              className="bh-mobile-sub"
              key={index}
              onClick={() =>
                navigate("/" + item.title.replace(/[-\s/]/g, ""))
              }
            >
              {item.title}
            </div>
          ))}

          {selectedCategory?.extraItems?.map((item, index) => (
            <div
              className="bh-mobile-sub"
              key={"extra-" + index}
              onClick={() =>
                navigate("/" + item.title.replace(/[-\s/]/g, ""))
              }
            >
              {item.title}
            </div>
          ))}
        </div>

      </div>
    </header>
  );
}

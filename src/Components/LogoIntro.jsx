import React, { useEffect, useState } from "react";
import "./logoIntro.css";


export default function LogoIntro({ onFinish }) {
  const [hide, setHide] = useState(false);
  const [ready, setReady] = useState(false); // animation finished

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setHide(true); // move to header
    }, 1500);

    const timer2 = setTimeout(() => {
      setReady(true); // animation finished → allow scroll hide
    //   onFinish();
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onFinish]);

  // SCROLL BEHAVIOR: hide logo when scrolling down
  useEffect(() => {
    const logo = document.querySelector(".intro-logo");

    function handleScroll() {
      if (!logo) return;
      if (window.scrollY > 50) {
        logo.classList.add("logo-hidden");   // hide
      } else {
        logo.classList.remove("logo-hidden"); // show
      }
    }

    if (ready) {
      window.addEventListener("scroll", handleScroll);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [ready]);

  return (
    <>
     <div>
         {/* DARK BACKGROUND */}
      {!ready && <div className={`intro-bg ${hide ? "fade-out" : ""}`} />}

      {/* LOGO */}
      <img
        src="./logo.png"
        alt="Logo"
        className={`intro-logo ${hide ? "move-to-header" : ""}`}
      />
     </div>
    </>
  );
}

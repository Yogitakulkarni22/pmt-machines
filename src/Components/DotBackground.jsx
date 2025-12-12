import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./dotBackground.css";

export default function DotBackground({ children }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // ensure document exists (avoid SSR issues)
    setMounted(true);
  }, []);

  useEffect(() => {
    const cursorDot = dotRef.current;
    const cursorRing = ringRef.current;
    if (!cursorDot || !cursorRing) return;

    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let rafId = null;

    const moveCursor = (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
    };

    function animate() {
      // defend against unmounted
      if (!cursorDot || !cursorRing) return;

      // dot follows almost instantly
      cursorDot.style.left = dotX + "px";
      cursorDot.style.top = dotY + "px";

      // ring follows with smooth delay
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";

      rafId = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", moveCursor);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mounted]);

  // Create portal elements into document.body so they can't be clipped
  return (
    <>
      {/* Background + cursor are portaled to body */}
      {mounted &&
        createPortal(
          <div className="dot-wrapper" aria-hidden="true" />,
          document.body
        )}
      {mounted &&
        createPortal(
          <div className="cursor-ring" ref={ringRef} aria-hidden="true" />,
          document.body
        )}
      {mounted &&
        createPortal(
          <div className="cursor-dot" ref={dotRef} aria-hidden="true" />,
          document.body
        )}

      {/* Normal page content stays where you place the component */}
      <div className="content-area">{children}</div>
    </>
  );
}

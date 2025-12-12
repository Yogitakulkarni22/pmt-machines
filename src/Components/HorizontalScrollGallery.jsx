import React, { useEffect, useRef, useState } from "react";
import "./HorizontalScrollGallery.css";

// IMPORT YOUR LOCAL IMAGES
import event1 from "../assets/Events/event1.jpg";
import event2 from "../assets/Events/event2.jpg";
import event3 from "../assets/Events/event3.jpg";
import event4 from "../assets/Events/event4.jpg";

export default function HorizontalScrollGallery() {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const [containerHeight, setContainerHeight] = useState(0);

  const items = [
    { image: event1, title: "Event 1", body: "Description for Event 1" },
    { image: event2, title: "Event 2", body: "Description for Event 2" },
    { image: event3, title: "Event 3", body: "Description for Event 3" },
    { image: event4, title: "Event 4", body: "Description for Event 4" }
  ];

  useEffect(() => {
    const update = () => {
      if (!containerRef.current || !scrollerRef.current) return;

      const scroller = scrollerRef.current;
      const totalWidth = scroller.scrollWidth;
      const vw = window.innerWidth;

      const height = Math.max(
        totalWidth - vw + window.innerHeight,
        window.innerHeight
      );

      setContainerHeight(height);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    let rafId = null;

    const onScroll = () => {
      if (!containerRef.current || !scrollerRef.current) return;

      const container = containerRef.current;
      const scroller = scrollerRef.current;

      const rect = container.getBoundingClientRect();
      const start = Math.max(0, -rect.top);
      const max = containerHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, start / (max || 1)));

      const translateX = -progress * (scroller.scrollWidth - window.innerWidth);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        scroller.style.transform = `translateX(${translateX}px)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerHeight]);

  return (
    <div className="hsg-root">
      <div
        ref={containerRef}
        className="hsg-pin"
        style={{ height: containerHeight || "100vh" }}
      >
        <div className="hsg-sticky">
          <div ref={scrollerRef} className="hsg-scroller">
            {items.map((it, i) => (
              <div className="hsg-item" key={i}>
                <div className="hsg-card">
                  <div
                    className="hsg-media"
                    style={{ backgroundImage: `url(${it.image})` }}
                  />
                  <div className="hsg-text">
                    <h3 className="hsg-title">{it.title}</h3>
                    <p className="hsg-body">{it.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section after horizontal scroll */}
     
    </div>
  );
}

import React from "react";

// Import your components
import Header from "../Components/Header";
import Hero from "../Components/Hero";
import MachineCategoryScroller from "../Components/MachineCategoryScroller";
import PmtLegacySection from "../Components/PmtLegacySection";
import Products from "../Components/Products.jsx";
import SectionTitle from "../Components/SectionTitle.jsx";
import SectionBanner from "../Components/SectionBanner.jsx";
import CustomerLogoCarousel from "../Components/CustomerLogoCarousel.jsx";
// import HorizontalScrollGallery from "../Components/HorizontalScrollGallery.jsx";
import FullWidthVideo from "../Components/FullWidthVideo.jsx";

export default function Home() {
  return (
    <>
       <Header />
      <Hero />
      <MachineCategoryScroller/>
      <PmtLegacySection/>
      <CustomerLogoCarousel/>
      <SectionTitle/>
      <Products/>
      <SectionBanner/>
     {/* <HorizontalScrollGallery/> */}
      <FullWidthVideo/>
    
      
     
    </>
  );
}

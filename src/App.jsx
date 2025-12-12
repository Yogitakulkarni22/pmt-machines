import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Footer from "./Components/Footer.jsx";
import DotBackground from "./Components/DotBackground.jsx";
import LogoIntro from "./Components/LogoIntro.jsx";
import Home from "./Pages/Home";
import A15 from "./Pages/Automatic/A15.jsx";
import A25 from "./Pages/Automatic/A25.jsx";
import A32 from "./Pages/Automatic/A32.jsx";
import A42 from "./Pages/Automatic/A42.jsx";
import A60 from "./Pages/Automatic/A60.jsx";
import TD26 from "./Pages/Automatic/TD26.jsx";
import TD36 from "./Pages/Automatic/TD36.jsx";
import TB42 from "./Pages/Automatic/TB42.jsx";
import TB60 from "./Pages/Automatic/TB60.jsx";
import TBH6080 from "./Pages/Automatic/TBH6080.jsx";
import THU25 from "./Pages/Automatic/THU25.jsx";
import THU32 from "./Pages/Automatic/THU32.jsx";
import THU42 from "./Pages/Automatic/THU42.jsx";
import GEM200 from "./Pages/Cylindrical Grinding/GEM200.jsx";
import AWHSWH400 from "./Pages/Cylindrical Grinding/AWHSWH400.jsx";
import AWHSWH600 from "./Pages/Cylindrical Grinding/AWHSWH600.jsx";
import AWHSWH1000 from "./Pages/Cylindrical Grinding/AWHSWH1000.jsx";
import AWHSWH1500 from "./Pages/Cylindrical Grinding/AWHSWH1500.jsx";
import AWHSWH2000 from "./Pages/Cylindrical Grinding/AWHSWH2000.jsx";
import ZX3000 from "./Pages/Cylindrical Grinding/ZX3000.jsx";
import ZX4000 from "./Pages/Cylindrical Grinding/ZX4000.jsx";
import ZX5000 from "./Pages/Cylindrical Grinding/ZX5000.jsx";
import ZX6000 from "./Pages/Cylindrical Grinding/ZX6000.jsx";
import FIG50 from "./Pages/Internal/FIG50.jsx";
// import FIG100 from "./Pages/Internal/FIG100.JSX";
import FIG200 from "./Pages/Internal/FIG200.jsx";
import FIGE2x2100 from "./Pages/Internal/FIGE2x2100.jsx";
import FIGE2x2150 from "./Pages/Internal/FIGE2x2150.jsx";
import GT253242 from "./Pages/CNC Turning/GT253242.jsx";
import SC7NS from "./Pages/CNC Turning/SC7NS.jsx";
import SC55XL6N from "./Pages/CNC Turning/SC55XL6N.jsx";
import SC8N9N from "./Pages/CNC Turning/SC8N9N.jsx";
import SC12N from "./Pages/CNC Turning/SC12N.jsx";
import SC14 from "./Pages/CNC Turning/SC14.jsx";
import SCLSeries from "./Pages/CNC Turning/SCLSeries.jsx";
import SC20300040005000 from "./Pages/CNC Turning/SC20300040005000.jsx";
import SC2530004000500060008000 from "./Pages/CNC Turning/SC2530004000500060008000.jsx";
import VC1000 from "./Pages/VTL/VC1000.jsx";
import VC1600 from "./Pages/VTL/VC1600.jsx";
import VC3000 from "./Pages/VTL/VC3000.jsx";
import VC2000 from "./Pages/VTL/VC2000.jsx";
import VG1000 from "./Pages/VTL/VG1000.jsx";
import VG1250 from "./Pages/VTL/VG1250.jsx";
import VG800 from "./Pages/VTL/VG800.jsx";
import GCM200 from "./Pages/CNC Gear Hobbing/GCM200.jsx";
import GHM250 from "./Pages/CNC Gear Hobbing/GHM250.jsx";
import GHM250HS from "./Pages/CNC Gear Hobbing/GHM250HS.jsx";
import GHM600 from "./Pages/CNC Gear Hobbing/GHM600.jsx";
import GHM1000 from "./Pages/CNC Gear Hobbing/GHM1000.jsx";
import GSM250 from "./Pages/CNC Gear Hobbing/GSM250.jsx";
import P254 from "./Pages/CNC Gear Hobbing/P254.jsx";

import Enquiry from "./Pages/Enquiry.jsx";

import Jobwork from "./Pages/Jobwork.jsx";
import About from "./Pages/About.jsx";

export default function App() {
  return (
    <Router>
    {/* // <Router > */}
       <DotBackground>
        {/* <LogoIntro/> */}
      

      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/A15" element={<A15 />} />
           <Route path="/A25" element={<A25 />} />
           <Route path="/A32" element={<A32 />} />
           <Route path="/A42" element={<A42 />} />
           <Route path="/A60" element={<A60 />} />
           <Route path="/TD26" element={<TD26 />} />
           <Route path="/TD36" element={<TD36 />} />
           <Route path="/TB42" element={<TB42 />} />
           <Route path="/TB60" element={<TB60 />} />
           <Route path="/TBH6080" element={<TBH6080 />} />
            <Route path="/THU25" element={<THU25 />} />
             <Route path="/THU32" element={<THU32 />} />
              <Route path="/THU42" element={<THU42 />} />
              <Route path="/GEM200" element={<GEM200 />} />
              <Route path="/AWHSWH400" element={<AWHSWH400 />} />
              <Route path="/AWHSWH600" element={<AWHSWH600 />} />
              <Route path="/AWHSWH1000" element={<AWHSWH1000 />} />
              <Route path="/AWHSWH1500" element={<AWHSWH1500 />} />
              <Route path="/AWHSWH2000" element={<AWHSWH2000 />} />
              <Route path="/ZX3000" element={<ZX3000 />} />
              <Route path="/ZX4000" element={<ZX4000 />} />
              <Route path="/ZX5000" element={<ZX5000 />} />
              <Route path="/ZX6000" element={<ZX6000 />} />
               <Route path="/FIG50" element={<FIG50 />} />
                {/* <Route path="/FIG100" element={<FIG100 />} /> */}
                 <Route path="/FIG200" element={<FIG200 />} />
                  <Route path="/FIGE2x2100" element={<FIGE2x2100 />} />
                   <Route path="/FIGE2x2150" element={<FIGE2x2150 />} />
                   <Route path="/GT253242" element={<GT253242 />} />
                      <Route path="/SC55XL6N" element={<SC55XL6N />} />
                        <Route path="/SC7NS" element={<SC7NS />} />
                        <Route path="/SC8N9N" element={<SC8N9N />} />
                        <Route path="/SC12N" element={<SC12N />} />
                          <Route path="/SC14" element={<SC14 />} />
 <Route path="/SCLSeries" element={<SCLSeries />} />
  <Route path="/SC20300040005000" element={<SC20300040005000 />} />
    <Route path="/SC2530004000500060008000" element={<SC2530004000500060008000 />} />
     <Route path="/VC1000" element={<VC1000 />} />
      <Route path="/VC1600" element={<VC1600 />} />
       <Route path="/VC2000" element={<VC2000 />} />
        <Route path="/VC3000" element={<VC3000 />} />
           <Route path="/VG1000" element={<VG1000 />} />
              <Route path="/VG1250" element={<VG1250 />} />
                 <Route path="/VG800" element={<VG800 />} />
                  <Route path="/GCM200" element={<GCM200 />} />
                   <Route path="/GHM250" element={<GHM250 />} />
                    <Route path="/GHM250HS" element={<GHM250HS />} />
                     <Route path="/GHM600" element={<GHM600 />} />
                      <Route path="/GHM1000" element={<GHM1000 />} />
                       <Route path="/GSM250" element={<GSM250 />} />
                       
                       <Route path="/P254" element={<P254 />} />



           <Route path="/Jobwork" element={<Jobwork />} />
            <Route path="/About" element={<About />} />
            <Route path="/Enquiry" element={<Enquiry />} />
      
      </Routes>
      <Footer/>

      </DotBackground>
    </Router>
  );
}

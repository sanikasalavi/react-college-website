import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar/Navbar";
import Hero from "./component/Hero/Hero";
import Program from "./component/Program/Program";
import About from "./component/About/About";
import Campus from "./component/Campus/Campus";
import Testimonials from "./component/Testimonials/Testimonials";
import Contact from "./component/Contact/Contact";
// import Footer from "./component/Footer/Footer";

import Diploma from "./pages/Diploma";
import GraduationDegree from "./pages/GraduationDegree";
import PostDegree from "./pages/PostDegree";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Program />
              <About />
              <Campus />
              <Testimonials />
              <Contact />
            </>
          }
        />

        <Route path="/diploma" element={<Diploma />} />
        <Route path="/graduation-degree" element={<GraduationDegree />} />

        {/* ✅ FIXED ROUTE */}
        <Route path="/post-degree" element={<PostDegree />} />
      </Routes>

     
    </BrowserRouter>
  );
}

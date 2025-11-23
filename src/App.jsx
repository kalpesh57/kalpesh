import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import ThemeToggle from "./components/ThemeToggle";
import ParticlesBG from "./components/ParticlesBG";

export default function App() {
  return (
    <Router>
      {/* Particles background always present */}
      <ParticlesBG />

      {/* Navbar top (logo + links) */}
      <Navbar />

      {/* Theme toggle is page-level floating element */}
      <ThemeToggle />

      {/* Main content wrapper ensures footer sticks to bottom */}
      <main className="main-content container">
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <ProjectsSection />
            </>
          } />
          <Route path="/projects" element={<ProjectsSection />} />
          {/* add pages later if needed */}
        </Routes>
      </main>

      {/* Footer always bottom */}
      <Footer />
    </Router>
  );
}

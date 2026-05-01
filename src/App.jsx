import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Classes from "./components/Classes";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Scroll handler
function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const sectionId = location.pathname.replace("/", "");
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return null;
}

// Home page
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Classes />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen font-sans pt-16 overflow-hidden">
        
        {/* Background image layer */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed blur-sm brightness-75 scale-105"
          style={{
            backgroundImage: "url('/BGimage.jpg')",
          }}
        ></div>

        {/* Optional dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Main content */}
        <div className="relative z-10">
          <Navbar />
          <ScrollToSection />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<HomePage />} />
            <Route path="/classes" element={<HomePage />} />
            <Route path="/gallery" element={<HomePage />} />
            <Route path="/testimonials" element={<HomePage />} />
            <Route path="/contact" element={<HomePage />} />
          </Routes>
        </div>
      </div>
      <Analytics />
    </Router>
  );
}
export default App;
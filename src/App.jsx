import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Resume from "./components/Resume/Resume";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUpBtn, setShowUpBtn] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  // Detect mobile/tablet
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar when resizing to desktop
  useEffect(() => {
    if (!isMobile) setSidebarOpen(false);
  }, [isMobile]);

  // Track active section + show/hide up button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowUpBtn(window.scrollY > 300);
      const ids = ["home", "about", "resume", "project", "contact"];
      let current = "home";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 250) current = id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop, behavior: "smooth" });
    setSidebarOpen(false);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-container">
      {/* Hamburger — only on mobile/tablet */}
      {isMobile && (
        <button
          className="hamburger-btn"
          onClick={(e) => {
            e.stopPropagation();
            setSidebarOpen((prev) => !prev);
          }}
        >
          <i className={`fas ${sidebarOpen ? "fa-times" : "fa-bars"}`} />
        </button>
      )}

      {/* Dark backdrop overlay — closes sidebar on click */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "visible" : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavClick={scrollTo}
        isOpen={sidebarOpen}
      />

      {/* Scroll to top button */}
      {showUpBtn && (
        <button
          className="up-button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="fas fa-arrow-up" />
        </button>
      )}

      {/* Main Content */}
      <main className="main-content">
        <Home />
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

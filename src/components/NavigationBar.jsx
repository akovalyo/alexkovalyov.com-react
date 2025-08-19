import { useState, useEffect } from "react";
import { scrollToSection, scrollToTop } from "../utils/navigation";
import { motion, useTransform, useMotionValue } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/ak.png"; 

export default function NavigationBar({ scrollY }) {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored === "light") return false;
      if (stored === "dark") return true;
    }
    return true; // default to dark
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  // Optional scroll motion: default to fully visible when not provided
  const fallbackScroll = useMotionValue(200);
  const baseScroll = scrollY ?? fallbackScroll;
  const opacity = useTransform(baseScroll, [0, 200], [0, 1]);

  const onHome = location.pathname === "/";

  const goHome = () => {
    // Close mobile menu when navigating
    setIsMenuOpen(false);
    if (onHome) {
      scrollToTop();
    } else {
      navigate("/");
    }
  };

  const goSection = (sectionId) => {
    // Close mobile menu when navigating
    setIsMenuOpen(false);
    if (onHome) {
      scrollToSection(sectionId);
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  return (
    <motion.nav style={{ opacity }} className={"main-nav"}>
      <div className="nav-container">
        {/* Logo/Brand */}
        <div className="nav-brand">
          <button onClick={goHome} className="brand-btn">
            <img src={Logo} alt="Logo" className="nav-logo" />
          </button>
        </div>

        {/* Navigation Links (desktop) */}
        <div className="nav-links">
          <button onClick={goHome} className="nav-link">
            Home
          </button>
          <button
            onClick={() => goSection("projects-section")}
            className="nav-link"
          >
            Projects
          </button>
          <button
            onClick={() => goSection("blog-section")}
            className="nav-link"
          >
            Blog
          </button>
          <button
            onClick={() => goSection("contact-section")}
            className="nav-link"
          >
            Contact
          </button>
        </div>

        {/* Utility buttons */}
        <div className="nav-utils">
          <button
            className="nav-util-btn theme-btn"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-2a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM3.515 4.929l1.414-1.414L7.05 5.636 5.636 7.05 3.515 4.929zm14.85 14.85l1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zm-14.85 0l2.121-2.121L7.05 18.364l-1.414 1.414-2.121-2.121zm14.85-14.85L16.95 5.636l1.414-1.414 2.121 2.121-1.414 1.414zM23 11v2h-3v-2h3zM4 11v2H1v-2h3z" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73A8.15 8.15 0 0 1 9.08 5.49a8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36a10.14 10.14 0 1 0 14 11.69 1 1 0 0 0-.36-1.05zm-9.5 6.69A8.14 8.14 0 0 1 7.08 5.22v.27A10.15 10.15 0 0 0 17.22 15.63a9.79 9.79 0 0 0 2.1-.22A8.11 8.11 0 0 1 12.14 19.69z" />
              </svg>
            )}
          </button>

          {/* Mobile menu toggle (shown on small screens) */}
          <button
            className="nav-util-btn menu-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((v) => !v)}
            title={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              // Close (X) icon
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7a1 1 0 1 0-1.41 1.41L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.9a1 1 0 0 0 1.41-1.41L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4z" />
              </svg>
            ) : (
              // Hamburger icon
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <button onClick={goHome} className="nav-link">Home</button>
          <button onClick={() => goSection("projects-section")} className="nav-link">Projects</button>
          <button onClick={() => goSection("blog-section")} className="nav-link">Blog</button>
          <button onClick={() => goSection("contact-section")} className="nav-link">Contact</button>
        </div>
      )}
    </motion.nav>
  );
}

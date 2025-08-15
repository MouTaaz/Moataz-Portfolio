"use client";

import { useState, useEffect, useRef } from "react";
import { navItems } from "../constants/index.js";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [waterDropStyle, setWaterDropStyle] = useState({
    opacity: 0,
    left: 0,
    width: 0,
  });
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (event) => {
    const navContainer = navRef.current;
    const targetElement = event.currentTarget;
    if (navContainer && targetElement) {
      const navRect = navContainer.getBoundingClientRect();
      const targetRect = targetElement.getBoundingClientRect();
      const left = targetRect.left - navRect.left - 16;
      const width = targetRect.width + 32;
      setWaterDropStyle({
        opacity: 1,
        left,
        width,
        transform: "translateY(-50%) scale(1)",
      });
    }
  };

  const handleMouseLeave = () => {
    setWaterDropStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen((v) => !v);

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav className={`navbar-container ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <div className="navbar-logo">
          <a href="https://spotter.ai/" className="logo-link">
            <div className="flex items-center gap-3">
              <svg
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                viewBox="0 0 944.7 623.7"
                className="w-8 h-6"
              >
                <g id="dots_copy">
                  <circle fill="#008080" cx="150" cy="472.7" r="147.4"></circle>
                  <circle fill="#F84960" cx="150" cy="150.8" r="147.4"></circle>
                  <circle
                    fill="#BCDDDE"
                    cx="472.3"
                    cy="472.7"
                    r="147.4"
                  ></circle>
                  <circle
                    fill="#BCDDDE"
                    cx="794.7"
                    cy="472.7"
                    r="147.4"
                  ></circle>
                </g>
              </svg>
              <span className="logo-text">Spotter</span>
            </div>
          </a>
        </div>

        <div className="navbar-desktop">
          <div className="nav-items-container" ref={navRef}>
            <div className="water-drop" style={waterDropStyle}></div>
            {navItems.map((item, index) => (
              <div key={index} className="relative">
                {item.children ? (
                  <div className="relative">
                    <button
                      className="nav-item flex items-center gap-1"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => toggleDropdown(index)}
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {activeDropdown === index && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-black-100/95 backdrop-blur-lg border border-white/10 rounded-lg shadow-xl z-50">
                        <div className="py-2">
                          {item.children.map((child, childIndex) => (
                            <a
                              key={childIndex}
                              href={child.href}
                              className="block px-4 py-3 text-white-50 hover:text-white hover:bg-white/5 transition-all duration-200"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="nav-item"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="navbar-mobile">
          <button
            className="mobile-menu-button"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <div className={`hamburger ${isMobileMenuOpen ? "active" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>

      <div className={`mobile-dropdown ${isMobileMenuOpen ? "active" : ""}`}>
        <div className="mobile-menu-items">
          {navItems.map((item, index) => (
            <div key={index}>
              {item.children ? (
                <div>
                  <button
                    className="mobile-nav-item w-full text-left flex items-center justify-between"
                    onClick={() => toggleDropdown(index)}
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {activeDropdown === index && (
                    <div className="ml-4 mt-2 space-y-1">
                      {item.children.map((child, childIndex) => (
                        <a
                          key={childIndex}
                          href={child.href}
                          className="block py-2 px-4 text-white-50 hover:text-white transition-colors duration-200"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  className="mobile-nav-item block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import LogoMark from "../assets/icons/cva-logo-mark.png";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleGalleryClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById("gallery");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate("/#gallery");
    }
  };

  const isNewsActive =
    location.pathname === "/news" ||
    location.pathname.startsWith("/news/") ||
    location.pathname === "/blog";

  return (
    <header
      className={`cva-header ${scrolled ? "is-scrolled" : ""}`}
      ref={navRef}
    >
      <div className="cva-container cva-header-inner">
        {/* Zone 1: Brand Wordmark */}
        <Link to="/" className="cva-brand" aria-label="CVA Group Home">
          <img
            src={LogoMark}
            alt=""
            className="cva-brand-mark"
            width="34"
            height="34"
          />
          <span className="cva-brand-wordmark">CVA Group</span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="cva-nav-desktop" aria-label="Primary navigation">
          <Link
            to="/"
            className={`cva-nav-link ${
              location.pathname === "/" && location.hash !== "#gallery"
                ? "is-active"
                : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`cva-nav-link ${
              location.pathname === "/about" ? "is-active" : ""
            }`}
          >
            About
          </Link>
          <Link
            to="/services"
            className={`cva-nav-link ${
              location.pathname === "/services" ? "is-active" : ""
            }`}
          >
            Services
          </Link>
          <Link
            to="/academy"
            className={`cva-nav-link ${
              location.pathname === "/academy" ? "is-active" : ""
            }`}
          >
            Academy
          </Link>
          <a
            href="/#gallery"
            onClick={handleGalleryClick}
            className={`cva-nav-link ${
              location.pathname === "/" && location.hash === "#gallery"
                ? "is-active"
                : ""
            }`}
          >
            Gallery
          </a>
          <Link
            to="/news"
            className={`cva-nav-link ${isNewsActive ? "is-active" : ""}`}
          >
            News
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="cva-header-actions">
          <Link to="/contact" className="cva-header-cta">
            <span>Contact Us</span>
            <span className="cva-header-cta-icon" aria-hidden="true">
              <FiArrowUpRight />
            </span>
          </Link>

          <button
            type="button"
            className="cva-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav className="cva-mobile-drawer" aria-label="Mobile navigation">
          <div className="cva-container cva-mobile-drawer-inner">
            <Link to="/" className="cva-mobile-link">
              Home
            </Link>
            <Link to="/about" className="cva-mobile-link">
              About
            </Link>
            <Link to="/services" className="cva-mobile-link">
              Services
            </Link>
            <Link to="/academy" className="cva-mobile-link">
              Academy
            </Link>
            <a
              href="/#gallery"
              onClick={handleGalleryClick}
              className="cva-mobile-link"
            >
              Gallery
            </a>
            <Link to="/news" className="cva-mobile-link">
              News
            </Link>
            <Link to="/contact" className="btn-primary-cva cva-mobile-cta">
              <span>Contact Us</span>
              <span className="btn-circle-arrow" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
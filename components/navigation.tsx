"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

interface NavigationProps {
  onBookClick: () => void
}

export default function Navigation({ onBookClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Sticky Navigation Header */}
      <header className={`header ${isScrolled ? "header-scrolled" : ""}`} role="banner">
        <div className="container header-container">
          <a href="#" className="logo" aria-label="Aakash Savant Home">
            Aakash Savant
            <span className="logo-dot" aria-hidden="true"></span>
          </a>

          <nav className="nav-menu" role="navigation" aria-label="Main Navigation">
            <a href="#poster" className="nav-link">Workflow</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#portfolio" className="nav-link">Work</a>
            <a href="#roadmap" className="nav-link">AI Planner</a>
            <a href="#testimonials" className="nav-link">Testimonials</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button
              onClick={onBookClick}
              className="btn btn-primary btn-book-trigger"
              style={{ padding: "10px 20px", fontSize: "0.85rem" }}
            >
              Book a Call
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="mobile-nav-toggle"
              aria-label="Toggle Navigation Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`drawer-overlay ${isMobileMenuOpen ? "open" : ""}`}
        style={{ zIndex: 900 }}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div className="drawer" style={{ maxWidth: "300px" }} onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <span className="drawer-title">Menu</span>
            <button
              className="drawer-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
          <div className="drawer-content" style={{ padding: "24px" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <a
                href="#poster"
                className="mobile-nav-link"
                style={{ fontSize: "1.15rem", fontWeight: 600, color: "#FFFFFF" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Workflow
              </a>
              <a
                href="#about"
                className="mobile-nav-link"
                style={{ fontSize: "1.15rem", fontWeight: 600, color: "#FFFFFF" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#portfolio"
                className="mobile-nav-link"
                style={{ fontSize: "1.15rem", fontWeight: 600, color: "#FFFFFF" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Work
              </a>
              <a
                href="#roadmap"
                className="mobile-nav-link"
                style={{ fontSize: "1.15rem", fontWeight: 600, color: "#FFFFFF" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                AI Planner
              </a>
              <a
                href="#testimonials"
                className="mobile-nav-link"
                style={{ fontSize: "1.15rem", fontWeight: 600, color: "#FFFFFF" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Testimonials
              </a>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}

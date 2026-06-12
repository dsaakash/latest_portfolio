"use client"

import React from "react"
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"

interface FooterProps {
  onBookClick: () => void
}

export default function Footer({ onBookClick }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* Contact Section */}
      <section className="section section-dark" id="contact">
        <div className="container">
          <div className="cta-panel">
            <h2 className="cta-headline">Ready To Build Something That Matters?</h2>
            <p className="cta-subheadline">
              Whether you're launching an MVP, scoping an AI system, or optimizing cloud environments, let's establish a fast
              execution strategy.
            </p>
            <div className="cta-actions">
              <button onClick={onBookClick} className="btn btn-primary btn-book-trigger">
                Book Your Discovery Call
              </button>
              <button onClick={onBookClick} className="btn btn-secondary btn-book-trigger">
                Claim Free Audit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Site Footer */}
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-grid-layout">
            <div>
              <a href="#" className="logo">
                Aakash Savant
                <span className="logo-dot" aria-hidden="true"></span>
              </a>
              <p className="footer-desc">
                Helping startups and SaaS teams build scalable, high-performance AI-powered products and software systems from
                concept to cloud-native production.
              </p>
            </div>

            <div className="footer-links-grid">
              <div>
                <h4 className="footer-col-title">Services</h4>
                <ul className="footer-links-list">
                  <li>
                    <a href="#poster" className="footer-link-item">
                      AI Product Development
                    </a>
                  </li>
                  <li>
                    <a href="#poster" className="footer-link-item">
                      SaaS Engineering
                    </a>
                  </li>
                  <li>
                    <a href="#poster" className="footer-link-item">
                      Cloud & DevOps
                    </a>
                  </li>
                  <li>
                    <a href="#poster" className="footer-link-item">
                      Technical Consulting
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="footer-col-title">Connect</h4>
                <ul className="footer-links-list">
                  <li>
                    <a href="mailto:savantaakash322@gmail.com" className="footer-link-item">
                      <Mail size={14} style={{ color: "var(--color-accent-cyan)" }} />
                      savantaakash322@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919353083597" className="footer-link-item">
                      <Phone size={14} style={{ color: "var(--color-accent-cyan)" }} />
                      +91 9353083597
                    </a>
                  </li>
                  <li className="footer-link-item" style={{ cursor: "default" }}>
                    <MapPin size={14} style={{ color: "var(--color-accent-cyan)" }} />
                    Karnataka, India
                  </li>
                  <li style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                    <a
                      href="https://github.com/dsaakash"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link-item"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/aakashsavant/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link-item"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom-row">
            <p>&copy; {currentYear} Aakash Savant. All rights reserved.</p>
            <p>AI Solutions Architect | Senior Python Engineer | SaaS Partner</p>
          </div>
        </div>
      </footer>
    </>
  )
}

"use client"

import React from "react"

interface ProjectsShowcaseProps {
  onBookClick: () => void
}

export default function ProjectsShowcase({ onBookClick }: ProjectsShowcaseProps) {
  return (
    <section className="section section-dark fade-in-section" id="portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Built For <span>Real Business Outcomes</span>
          </h2>
          <p className="section-subtitle">Every project starts with a business problem, not a technology decision.</p>
        </div>

        <div className="portfolio-grid">
          {/* Project 1 */}
          <div className="portfolio-card">
            <div className="portfolio-visual">
              <div className="portfolio-pattern pattern-1"></div>
              <span className="portfolio-tag">AI & Automation</span>
              <div className="portfolio-icon">🤖</div>
            </div>
            <div className="portfolio-details">
              <h3 className="portfolio-title">AI Automation Platform</h3>
              <p className="portfolio-desc">
                Designed intelligent agent workflows that reduced manual workflow effort and improved operational efficiency
                through AI-powered automation.
              </p>
              <div className="portfolio-meta">
                <span className="meta-tag">FastAPI</span>
                <span className="meta-tag">LangChain</span>
                <span className="meta-tag">Celery</span>
                <span className="meta-tag">AWS</span>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="portfolio-card">
            <div className="portfolio-visual">
              <div className="portfolio-pattern pattern-2"></div>
              <span className="portfolio-tag">SaaS Platform</span>
              <div className="portfolio-icon">💻</div>
            </div>
            <div className="portfolio-details">
              <h3 className="portfolio-title">
                <a
                  href="https://rca.nirvriksh.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "inherit",
                    transition: "color 0.2s ease",
                  }}
                >
                  Nirvriksh Retail SaaS
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ color: "var(--color-accent-cyan)" }}
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </h3>
              <p className="portfolio-desc">
                Developed a high-performance retail management SaaS platform for clothing business owners, optimizing
                inventory tracking, billing generation, and real-time sales reporting.
              </p>
              <div className="portfolio-meta">
                <span className="meta-tag">React</span>
                <span className="meta-tag">Django</span>
                <span className="meta-tag">PostgreSQL</span>
                <span className="meta-tag">REST API</span>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="portfolio-card">
            <div className="portfolio-visual">
              <div className="portfolio-pattern pattern-3"></div>
              <span className="portfolio-tag">Enterprise Scale</span>
              <div className="portfolio-icon">⚙️</div>
            </div>
            <div className="portfolio-details">
              <h3 className="portfolio-title">Enterprise Software Solutions</h3>
              <p className="portfolio-desc">
                Developed business-critical systems focused on reliability, performance optimization, and long-term codebase
                maintainability.
              </p>
              <div className="portfolio-meta">
                <span className="meta-tag">Python</span>
                <span className="meta-tag">Kubernetes</span>
                <span className="meta-tag">FastAPI</span>
                <span className="meta-tag">Terraform</span>
              </div>
            </div>
          </div>
        </div>

        <div className="outcome-banner">
          <div className="outcome-content">
            <div className="outcome-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <span className="outcome-text">Focused on business impact, system scalability, and user experience.</span>
          </div>
          <button onClick={onBookClick} className="btn btn-accent btn-book-trigger" style={{ whiteSpace: "nowrap" }}>
            Let's Build Yours
          </button>
        </div>
      </div>
    </section>
  )
}

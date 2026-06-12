"use client"

import React from "react"

export default function PosterSection() {
  return (
    <section className="poster-wrapper" id="poster">
      <div className="grid-overlay"></div>
      <div className="container">
        <div className="poster-card">
          {/* Pill Tag */}
          <span className="pill-badge">
            <span className="pill-dot"></span>
            SENIOR AI SOLUTIONS ARCHITECT
          </span>

          {/* Headline */}
          <h2 className="poster-title">
            BUILDING HIGH-PERFORMANCE <span className="text-green-glow">AI & SAAS PRODUCTS.</span>
          </h2>

          {/* Subtitle */}
          <p className="poster-subtitle">
            I partner with founders and product teams to design, engineer, and scale custom AI integrations, robust API backends, and full-stack SaaS platforms.
          </p>

          {/* commented line */}
          <div className="code-comment">// CLIENT ENGAGEMENT PROCESS</div>

          {/* Steps Container */}
          <div className="steps-card">
            <div className="step-col">
              <div className="step-num">01</div>
              <div className="step-title">SCOPING</div>
              <div className="step-desc">Align business objectives, write detailed requirements, and scope MVP features.</div>
            </div>
            <div className="step-col">
              <div className="step-num">02</div>
              <div className="step-title">ARCHITECTURE</div>
              <div className="step-desc">Design domain models, LangGraph state-agent workflows, and database schemas.</div>
            </div>
            <div className="step-col">
              <div className="step-num">03</div>
              <div className="step-title">DEVELOPMENT</div>
              <div className="step-desc">Implement type-safe FastAPI/Django APIs and responsive React dashboard interfaces.</div>
            </div>
            <div className="step-col">
              <div className="step-num">04</div>
              <div className="step-title">DEPLOYMENT</div>
              <div className="step-desc">Dockerize microservices, script infrastructure via Terraform, and launch to AWS.</div>
            </div>
          </div>

          {/* Side by Side Cards */}
          <div className="glow-cards-grid">
            {/* Left Card: Services */}
            <div className="glow-card card-cyan">
              <h3 className="card-glow-title text-cyan">CORE SERVICES</h3>
              <ul className="bullets-list">
                <li>
                  <span className="bullet-cyan">✓</span>
                  <div>
                    <strong>Generative AI Systems</strong> — Custom LLM agents, stateful LangGraph workflows, and hybrid RAG search.
                  </div>
                </li>
                <li>
                  <span className="bullet-cyan">✓</span>
                  <div>
                    <strong>Backend Engineering</strong> — High-performance REST & GraphQL APIs using FastAPI and Django.
                  </div>
                </li>
                <li>
                  <span className="bullet-cyan">✓</span>
                  <div>
                    <strong>Cloud Scaling & DevOps</strong> — Container orchestration with Kubernetes, Docker, and CI/CD pipelines.
                  </div>
                </li>
                <li>
                  <span className="bullet-cyan">✓</span>
                  <div>
                    <strong>Technical Architecture</strong> — Code audits, database optimization, and technology stack selection.
                  </div>
                </li>
              </ul>
            </div>

            {/* Right Card: Tech Stack */}
            <div className="glow-card card-yellow">
              <h3 className="card-glow-title text-yellow">PRODUCTION-READY STACK</h3>
              <ul className="bullets-list">
                <li>
                  <span className="bullet-yellow">→</span>
                  <div>
                    <strong>Python & APIs</strong> — FastAPI, Django REST Framework, Celery asynchronous task queues.
                  </div>
                </li>
                <li>
                  <span className="bullet-yellow">→</span>
                  <div>
                    <strong>AI Frameworks</strong> — LangGraph, LangChain, OpenAI & Claude APIs, Qdrant vector databases.
                  </div>
                </li>
                <li>
                  <span className="bullet-yellow">→</span>
                  <div>
                    <strong>Frontend & Web</strong> — React, Next.js, modern CSS layouts, type-safe TypeScript.
                  </div>
                </li>
                <li>
                  <span className="bullet-yellow">→</span>
                  <div>
                    <strong>DevOps & Cloud</strong> — AWS, GCP, Docker, Kubernetes, Terraform infra-as-code scripting.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Green Philosophy Banner */}
          <div className="green-banner">
            CLEAN ARCHITECTURE + ROBUST IMPLEMENTATION = RELIABLE SYSTEMS READY FOR{" "}
            <span className="green-glow-text">REAL USER TRAFFIC.</span>
          </div>

          {/* Day Sprint Section */}
          <div className="roadmap-title">THE 5-PHASE SPRINT ROADMAP</div>
          <div className="roadmap-grid">
            <div className="day-card">
              <div className="day-badge">PHASE 1</div>
              <div className="day-text">Audit scope, finalize architecture</div>
            </div>
            <div className="day-card">
              <div className="day-badge">PHASE 2</div>
              <div className="day-text">Rapid API backend & agent logic</div>
            </div>
            <div className="day-card">
              <div className="day-badge">PHASE 3</div>
              <div className="day-text">Frontend dashboard & UI hookup</div>
            </div>
            <div className="day-card">
              <div className="day-badge">PHASE 4</div>
              <div className="day-text">AWS staging load & security tests</div>
            </div>
            <div className="day-card">
              <div className="day-badge">PHASE 5</div>
              <div className="day-text">Production launch & tech handoff</div>
            </div>
          </div>

          {/* Poster Footer */}
          <div className="poster-footer">
            <div className="footer-quote">
              BUILD WITH INTEGRITY. SCALABILITY PREVENTS SYSTEM DOWNTIME —{" "}
              <span className="quote-orange">QUALITY PAYS OFF.</span>
            </div>
            <div className="footer-brand">AAKASH SAVANT</div>
          </div>
        </div>
      </div>
    </section>
  )
}

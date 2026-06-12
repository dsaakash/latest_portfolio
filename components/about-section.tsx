"use client"

import React from "react"
import Image from "next/image"

export default function AboutSection() {
  return (
    <section className="section section-dark fade-in-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="image-frame">
            <Image
              src="/aakash.png"
              alt="Aakash Savant AI Solutions Architect"
              width={356}
              height={356}
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="about-body">
          <h2 className="section-title">
            Technology Is Easy.
            <br />
            <span>Building The Right Product</span> Is Hard.
          </h2>
          <p>
            Most software projects fail because teams focus on features instead of outcomes.{" "}
            <strong>I help businesses bridge the gap between vision and execution</strong> by combining product strategy, AI
            implementation, software architecture, and engineering excellence.
          </p>
          <p>
            With expertise across AI systems, backend engineering, cloud infrastructure, SaaS platforms, automation workflows,
            and scalable product development, I help companies move from uncertainty to launch with a clear technical roadmap.
          </p>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-value">5+ Years</span>
              <span className="stat-label">Engineering Experience</span>
            </div>

            <div className="stat-card">
              <span className="stat-value">AI + SaaS</span>
              <span className="stat-label">Primary Specialist Area</span>
            </div>

            <div className="stat-card">
              <span className="stat-value">End-to-End</span>
              <span className="stat-label">Full Product Validation</span>
            </div>

            <div className="stat-card">
              <span className="stat-value">Scale Ready</span>
              <span className="stat-label">Startup to Enterprise</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

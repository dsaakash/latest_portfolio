import React from "react"

const starIcon = (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
  </svg>
)

export default function TestimonialsSection() {
  return (
    <section className="section section-dark fade-in-section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            What <span>Clients Value</span>
          </h2>
          <p className="section-subtitle">Real experiences and feedback from startup founders who partnered with me.</p>
        </div>

        <div className="testimonials-grid">
          {/* Testimonial 1 */}
          <div className="testimonial-card">
            <div className="testimonial-stars" aria-label="5 stars rating">
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
            </div>
            <p className="testimonial-quote">
              "Aakash brings strong technical depth while always keeping the business objective in focus. He quickly identifies
              practical solutions and executes efficiently."
            </p>
            <div className="testimonial-client">
              <div className="client-avatar">SL</div>
              <div className="client-info">
                <span className="client-name">Siddharth L.</span>
                <span className="client-role">Founder, SaaS Automation Startup</span>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="testimonial-card">
            <div className="testimonial-stars" aria-label="5 stars rating">
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
            </div>
            <p className="testimonial-quote">
              "From architecture planning to deployment, the process was structured, transparent, and focused on outcomes."
            </p>
            <div className="testimonial-client">
              <div className="client-avatar">MD</div>
              <div className="client-info">
                <span className="client-name">Marcus D.</span>
                <span className="client-role">VP Product, EdTech Enterprise</span>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="testimonial-card">
            <div className="testimonial-stars" aria-label="5 stars rating">
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
              {starIcon}
            </div>
            <p className="testimonial-quote">
              "Excellent understanding of AI, backend systems, cloud infrastructure, and product development. A valuable
              technical partner."
            </p>
            <div className="testimonial-client">
              <div className="client-avatar">AK</div>
              <div className="client-info">
                <span className="client-name">Anand K.</span>
                <span className="client-role">Founder & CEO, HealthTech Ventures</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

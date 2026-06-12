"use client"

import { useState, useEffect, useRef } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import PosterSection from "@/components/poster-section"
import AboutSection from "@/components/about-section"
import ProjectsShowcase from "@/components/projects-showcase"
import FeasibilityWidget from "@/components/feasibility-widget"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"
import BookingDrawer from "@/components/booking-drawer"

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const cursorGlowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 1. Mouse Aura Cursor Tracking
    const handleMouseMove = (e: MouseEvent) => {
      const glow = cursorGlowRef.current
      if (glow) {
        glow.style.left = e.clientX + "px"
        glow.style.top = e.clientY + "px"
      }
    }

    document.addEventListener("mousemove", handleMouseMove)

    // 2. Scroll Fade-in Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.08 }
    )

    document.querySelectorAll(".fade-in-section").forEach((section) => {
      observer.observe(section)
    })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      observer.disconnect()
    }
  }, [])

  const openBooking = () => {
    setIsBookingOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeBooking = () => {
    setIsBookingOpen(false)
    document.body.style.overflow = ""
  }

  return (
    <main className="min-h-screen bg-[#030508] relative">
      {/* Mouse Tracking Aura */}
      <div ref={cursorGlowRef} className="cursor-light" id="cursor-glow" aria-hidden="true"></div>

      <Navigation onBookClick={openBooking} />
      <HeroSection onBookClick={openBooking} />
      <PosterSection />
      <AboutSection />
      <ProjectsShowcase onBookClick={openBooking} />
      <FeasibilityWidget onBookClick={openBooking} />
      <TestimonialsSection />
      <Footer onBookClick={openBooking} />

      <BookingDrawer isOpen={isBookingOpen} onClose={closeBooking} />
    </main>
  )
}

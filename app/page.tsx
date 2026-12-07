"use client"

import React, { useState } from "react"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import BookingDrawer from "@/components/booking-drawer"
import DigitalStudio from "@/components/studio/digital-studio"
import TraditionalPortfolio from "@/components/studio/traditional-portfolio"

export default function HomePage() {
  const [mode, setMode] = useState<"studio" | "traditional">("studio")
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const openBooking = () => setIsBookingOpen(true)
  const closeBooking = () => setIsBookingOpen(false)

  return (
    <div className="flex min-h-screen flex-col bg-[#0F172A]">
      <SiteHeader onBookClick={openBooking} studioMode={mode} onToggleMode={setMode} />

      <main className="flex-1">
        {mode === "studio" ? (
          <DigitalStudio
            onBookClick={openBooking}
            onSwitchToTraditional={() => setMode("traditional")}
          />
        ) : (
          <TraditionalPortfolio
            onBookClick={openBooking}
            onSwitchToStudio={() => setMode("studio")}
          />
        )}
      </main>

      <SiteFooter onBookClick={openBooking} />
      <BookingDrawer isOpen={isBookingOpen} onClose={closeBooking} />
    </div>
  )
}

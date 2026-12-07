"use client"

import React, { useState } from "react"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import BookingDrawer from "@/components/booking-drawer"

export default function PageShell({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-[#0F172A]">
      <SiteHeader onBookClick={() => setIsBookingOpen(true)} />
      <main className="flex-1">{children}</main>
      <SiteFooter onBookClick={() => setIsBookingOpen(true)} />
      <BookingDrawer isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  )
}

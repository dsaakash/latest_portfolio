"use client"

import React, { useEffect } from "react"
import { Calendar, ExternalLink, X } from "lucide-react"
import { CAL_BOOKING_URL, CAL_EMBED_URL } from "@/lib/portfolio-data"

interface BookingDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function BookingDrawer({ isOpen, onClose }: BookingDrawerProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-[#334155] bg-[#0F172A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#334155] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#06B6D4]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h2 id="booking-drawer-title" className="text-base font-semibold text-[#E2E8F0]">
                Book a Discovery Call
              </h2>
              <p className="text-xs text-[#94A3B8]">SaaS, AI &amp; Architecture Strategy Session</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition hover:border-[#06B6D4] hover:text-[#06B6D4]"
            >
              Open in Cal.com
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={onClose}
              aria-label="Close booking drawer"
              className="rounded-lg border border-[#334155] p-2 text-[#94A3B8] transition hover:border-[#475569] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden bg-[#0B1120]">
          <iframe
            src={CAL_EMBED_URL}
            className="h-full w-full border-0"
            allow="camera; microphone; autoplay; clipboard-write"
            title="Book a SaaS, AI & ERP Strategy Call with Aakash Savant"
          />
        </div>
      </div>
    </div>
  )
}

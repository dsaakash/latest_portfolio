"use client"

import React from "react"
import { X } from "lucide-react"

interface BookingDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function BookingDrawer({ isOpen, onClose }: BookingDrawerProps) {
  return (
    <div
      className={`drawer-overlay ${isOpen ? "open" : ""}`}
      onClick={onClose}
      aria-hidden={!isOpen}
      style={{ zIndex: 1000 }}
    >
      <div
        className="drawer"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "650px", width: "100%" }}
      >
        <div className="drawer-header">
          <span className="drawer-title" id="booking-drawer-title">
            Book a Discovery Session
          </span>
          <button className="drawer-close" onClick={onClose} aria-label="Close booking drawer">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-content" style={{ padding: 0, height: "calc(100% - 70px)", overflow: "hidden" }}>
          {isOpen && (
            <iframe
              src="https://cal.com/retailos-demo/30min?embed=true"
              style={{ width: "100%", height: "100%", border: "0" }}
              allow="camera; microphone; autoplay; clipboard-write"
              title="Cal.com scheduling link"
            />
          )}
        </div>
      </div>
    </div>
  )
}


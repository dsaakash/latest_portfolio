"use client"

import type React from "react"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { X, Calendar, ExternalLink } from "lucide-react"

interface CalendarModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CalendarModal({ isOpen, onClose }: CalendarModalProps) {
  const calendarUrl =
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ280RcjJ2OxmMwPuhzEsnEhrIL8AaaAY2oQbUu2RqrCJxZQVwd6CZYKBknVeVhWx-b-C4Lw5BwQ?gv=true"

  // Handle ESC key and prevent background scrolling
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleCloseClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
      onClick={handleBackdropClick}
    >
      <Card className="w-full h-full sm:h-auto sm:max-w-7xl sm:max-h-[90vh] bg-white sm:rounded-2xl shadow-2xl border-0 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white relative flex-shrink-0">
          <button
            onClick={handleCloseClick}
            className="absolute top-3 right-3 p-2 hover:bg-white/20 rounded-full transition-colors z-20"
            aria-label="Close calendar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 pr-12">
            <Calendar className="w-6 h-6 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold">Book Your Project Discussion</h2>
              <p className="text-blue-100 text-sm">Schedule a consultation with Aakash Savant</p>
            </div>
          </div>
        </div>

        {/* Calendar Content */}
        <CardContent className="p-0 flex-1 flex flex-col min-h-0">
          {/* Google Calendar Iframe */}
          <div className="relative flex-1 min-h-0">
            <iframe
              src={calendarUrl}
              className="w-full h-full border-0"
              title="Book a consultation with Aakash Savant"
              loading="lazy"
              allow="camera; microphone; geolocation"
              style={{
                minHeight: "500px",
                height: "100%",
              }}
            />
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t flex-shrink-0">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600 text-center sm:text-left">
                <p className="font-medium">📅 Select your preferred time slot above</p>
                <p className="text-xs mt-1">Press ESC to close • Having issues? Try opening in a new tab</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Button
                  variant="outline"
                  onClick={() => window.open(calendarUrl, "_blank")}
                  className="bg-white border-gray-300 hover:bg-gray-50 w-full sm:w-auto"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open in New Tab
                </Button>

                <Button
                  onClick={handleCloseClick}
                  className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

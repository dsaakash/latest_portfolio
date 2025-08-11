"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import CalendarModal from "./calendar-modal"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  const navItems = ["About", "Services", "Projects", "Proof", "Contact"]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-40">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">AS</span>
            </div>
            <span className="font-bold text-lg sm:text-xl text-gray-900 truncate">Aakash Savant</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className="bg-green-500 hover:bg-green-600 text-white px-4 lg:px-6 py-2 rounded-lg font-semibold text-sm lg:text-base"
              onClick={() => setIsCalendarOpen(true)}
            >
              <Phone className="w-3 h-3 lg:w-4 lg:h-4 mr-2" />
              Book a call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <Button
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold w-full"
                onClick={() => {
                  setIsCalendarOpen(true)
                  setIsMenuOpen(false)
                }}
              >
                <Phone className="w-4 h-4 mr-2" />
                Book a call
              </Button>
            </div>
          </div>
        )}
      </div>

      <CalendarModal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </nav>
  )
}

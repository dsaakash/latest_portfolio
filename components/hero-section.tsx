"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Calendar, Sparkles, Zap } from "lucide-react"
import CalendarModal from "./calendar-modal"

const titles = ["Full Stack Engineer", "AI Agents Specialist", "Mobile App Creator", "Startup Consultant"]

export default function HeroSection() {
  const [currentTitle, setCurrentTitle] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = titles[currentTitle]

        if (!isDeleting) {
          setDisplayText(current.substring(0, displayText.length + 1))

          if (displayText === current) {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          setDisplayText(current.substring(0, displayText.length - 1))

          if (displayText === "") {
            setIsDeleting(false)
            setCurrentTitle((prev) => (prev + 1) % titles.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentTitle])

  return (
    <section className="relative pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-0 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
          <div className="absolute top-8 left-16 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
          <div className="absolute top-16 left-32 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
          <div className="absolute top-24 left-8 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
          <div className="absolute top-32 left-24 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
          <div className="absolute top-40 left-40 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        </div>
      </div>

      {/* Floating Elements - Hidden on mobile for performance */}
      <div className="hidden sm:block absolute top-20 left-10 w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
      <div className="hidden sm:block absolute top-40 right-20 w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 animate-bounce"></div>
      <div className="hidden sm:block absolute bottom-40 left-20 w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-20 animate-pulse delay-1000"></div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200 shadow-lg">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 mr-2" />
              <span className="text-xs sm:text-sm font-semibold text-gray-700">
                Full Stack Engineer • AI Agents • Mobile
              </span>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 leading-tight">
                Aakash Savant
              </h1>

              <div className="h-16 sm:h-20 flex items-center justify-center lg:justify-start">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 border-r-3 border-blue-600 animate-pulse pr-1">
                    {displayText}
                  </span>
                </h2>
              </div>

              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Helping startups and enterprises design, build, and scale products — from{" "}
                <span className="font-semibold text-blue-600">MVP to millions of users</span>.
              </p>
            </div>

            {/* Enhanced CTA Buttons - Responsive */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 text-sm sm:text-base"
                onClick={() => setIsCalendarOpen(true)}
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Book a call
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="group border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-sm sm:text-base"
              >
                View projects
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:rotate-12 transition-transform" />
              </Button>

              <Button
                variant="ghost"
                size="lg"
                className="group text-gray-600 hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold hover:bg-white/50 backdrop-blur-sm transition-all duration-300 text-sm sm:text-base"
                onClick={() => window.open("https://github.com/dsaakash", "_blank")}
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:rotate-12 transition-transform" />
                GitHub
              </Button>
            </div>

            {/* Enhanced Stats - Responsive */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8">
              {[
                { number: "50+", label: "Projects Delivered", color: "from-blue-500 to-cyan-500" },
                { number: "₹5Cr+", label: "Revenue Generated", color: "from-green-500 to-emerald-500" },
                { number: "98%", label: "Client Satisfaction", color: "from-purple-500 to-pink-500" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-3 sm:p-4 bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-white/20 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}
                  >
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Right Content - Responsive */}
          <div className="relative mt-8 lg:mt-0">
            {/* Profile Photo with Enhanced Effects */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-30 group-hover:opacity-50 blur-lg transition-all duration-500"></div>
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/50 transform group-hover:scale-105 transition-all duration-500">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aakash-PpXBcNDsbEc3OJ3zSFB0uWFuW3bah8.jpeg"
                  alt="Aakash Savant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Enhanced Floating Badge */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-300">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"></div>
                  <span className="font-bold text-xs sm:text-sm">Available for projects</span>
                </div>
              </div>
            </div>

            {/* Enhanced Skills Card - Responsive */}
            <div className="mt-6 sm:mt-8 bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mr-3"></div>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Core Skills & Tools</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {[
                  "React",
                  "Next.js",
                  "Flutter",
                  "Python",
                  "Node.js",
                  "Django",
                  "FastAPI",
                  "PostgreSQL",
                  "LangChain",
                  "OpenAI API",
                  "AWS",
                  "Azure",
                ].map((skill, index) => (
                  <div
                    key={skill}
                    className="bg-gradient-to-r from-gray-50 to-blue-50 text-gray-700 px-2 py-1 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold text-center hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 transform hover:scale-105 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <CalendarModal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </section>
  )
}

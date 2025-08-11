"use client"

import { useState, useEffect, useRef } from "react"

const stats = [
  { number: 50, suffix: "+", label: "Projects Completed", duration: 2000 },
  { number: 98, suffix: "%", label: "Client Satisfaction", duration: 2500 },
  { number: 5, suffix: "Cr+", label: "Revenue Generated", duration: 3000 },
  { number: 100, suffix: "K+", label: "Users Impacted", duration: 2800 },
]

export default function ResultsSection() {
  const [visibleStats, setVisibleStats] = useState<boolean[]>(new Array(stats.length).fill(false))
  const [animatedNumbers, setAnimatedNumbers] = useState<number[]>(new Array(stats.length).fill(0))
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleStats(new Array(stats.length).fill(true))

            stats.forEach((stat, index) => {
              let start = 0
              const increment = stat.number / (stat.duration / 50)

              const timer = setInterval(() => {
                start += increment
                if (start >= stat.number) {
                  setAnimatedNumbers((prev) => {
                    const newNumbers = [...prev]
                    newNumbers[index] = stat.number
                    return newNumbers
                  })
                  clearInterval(timer)
                } else {
                  setAnimatedNumbers((prev) => {
                    const newNumbers = [...prev]
                    newNumbers[index] = Math.floor(start)
                    return newNumbers
                  })
                }
              }, 50)
            })
          }
        })
      },
      { threshold: 0.5 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-red-500">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Results That Speak</h2>
          <p className="text-xl text-red-100 max-w-2xl mx-auto">
            Numbers don't lie. Here's the measurable impact I've delivered for my clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 transform ${
                visibleStats[index] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {animatedNumbers[index]}
                {stat.suffix}
              </div>
              <div className="text-red-100 text-lg font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Your Project Could Be Next</h3>
            <p className="text-red-100 mb-6">
              Join the growing list of successful businesses that have transformed their operations with my solutions.
            </p>
            <button className="bg-white text-red-500 hover:bg-red-50 px-8 py-3 rounded-none font-semibold transition-colors">
              Let's Discuss Your Goals
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

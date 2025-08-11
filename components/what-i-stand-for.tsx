"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Zap, Users, Award } from "lucide-react"

const principles = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "Every line of code serves a purpose - delivering measurable business impact",
    stats: "40% avg. performance boost",
  },
  {
    icon: Zap,
    title: "Innovation First",
    description: "Leveraging cutting-edge technologies to solve complex challenges",
    stats: "15+ modern tech stacks",
  },
  {
    icon: Users,
    title: "User-Centric",
    description: "Building experiences that users love and businesses profit from",
    stats: "98% client satisfaction",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "Delivering production-ready solutions with clean, maintainable code",
    stats: "Zero critical bugs",
  },
]

export default function WhatIStandFor() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            principles.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">What I Stand For</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My core principles that drive every project and ensure exceptional outcomes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            const isVisible = visibleCards.includes(index)

            return (
              <Card
                key={index}
                className={`text-center border-0 shadow-lg transition-all duration-700 transform ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{principle.title}</h3>
                    <p className="text-gray-600 mb-4">{principle.description}</p>
                    <div className="text-sm font-semibold text-red-500 bg-red-50 px-3 py-1 rounded-full inline-block">
                      {principle.stats}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

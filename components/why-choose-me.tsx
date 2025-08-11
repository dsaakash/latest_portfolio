"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Clock, Shield, Lightbulb, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Proven Track Record",
    description: "50+ successful projects delivered on time and within budget",
    highlight: "100% on-time delivery",
  },
  {
    icon: Shield,
    title: "Enterprise Quality",
    description: "Production-ready code with comprehensive testing and documentation",
    highlight: "Zero critical bugs",
  },
  {
    icon: Lightbulb,
    title: "Innovation Mindset",
    description: "Always exploring latest technologies to give you competitive advantage",
    highlight: "15+ tech stacks mastered",
  },
  {
    icon: HeartHandshake,
    title: "Partnership Approach",
    description: "Your success is my success - I'm invested in your long-term growth",
    highlight: "98% client retention",
  },
]

export default function WhyChooseMe() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Why Choose Me?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            When you work with me, you're not just hiring a developer - you're partnering with someone who cares about
            your success as much as you do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                      <p className="text-gray-600 mb-3">{reason.description}</p>
                      <div className="text-sm font-semibold text-red-500 bg-red-50 px-3 py-1 rounded-full inline-block">
                        {reason.highlight}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Your Ideas?</h3>
            <p className="text-gray-600 mb-6">
              Let's discuss how I can help you achieve your business goals with cutting-edge technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-none font-semibold transition-colors">
                Start Your Project
              </button>
              <button className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-none font-semibold transition-colors">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

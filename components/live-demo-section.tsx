"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw, ExternalLink, Code, Smartphone, Bot, Globe, Calendar } from "lucide-react"
import CalendarModal from "./calendar-modal"

const demoProjects = [
  {
    id: 1,
    title: "AI Chatbot Demo",
    description: "Interactive AI assistant with natural language processing",
    icon: Bot,
    demoUrl: "#",
    features: ["Natural Language Processing", "Context Awareness", "Multi-language Support"],
    tech: ["OpenAI", "LangChain", "React"],
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description: "Full-featured online store with payment integration",
    icon: Globe,
    demoUrl: "#",
    features: ["Product Catalog", "Payment Gateway", "Order Management"],
    tech: ["React", "Node.js", "Stripe"],
  },
  {
    id: 3,
    title: "Mobile App Preview",
    description: "Cross-platform mobile app with real-time features",
    icon: Smartphone,
    demoUrl: "#",
    features: ["Real-time Updates", "Push Notifications", "Offline Support"],
    tech: ["Flutter", "Firebase", "WebRTC"],
  },
]

export default function LiveDemoSection() {
  const [activeDemo, setActiveDemo] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  return (
    <section className="py-20 px-6 bg-gray-900 text-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">See My Work in Action</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just read about it - interact with live demos of real projects and see the quality of work you can
            expect
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {demoProjects.map((project, index) => {
            const Icon = project.icon
            const isActive = activeDemo === index

            return (
              <Card
                key={project.id}
                className={`cursor-pointer transition-all duration-300 border-0 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-2xl scale-105"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
                onClick={() => setActiveDemo(index)}
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                      isActive ? "bg-white/20" : "bg-gray-700"
                    }`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className={`mb-6 ${isActive ? "text-blue-100" : "text-gray-400"}`}>{project.description}</p>

                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`text-sm flex items-center ${isActive ? "text-blue-100" : "text-gray-500"}`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full mr-3 ${isActive ? "bg-white" : "bg-gray-600"}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs px-2 py-1 rounded-full ${
                          isActive ? "bg-white/20 text-white" : "bg-gray-700 text-gray-400"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Demo Player */}
        <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">{demoProjects[activeDemo].title}</h3>
              <p className="text-gray-300 mb-6">{demoProjects[activeDemo].description}</p>

              <div className="flex items-center space-x-4 mb-8">
                <Button
                  size="lg"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3"
                >
                  {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                  {isPlaying ? "Pause Demo" : "Play Demo"}
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700 px-6 py-3 bg-transparent"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Restart
                </Button>
              </div>

              <div className="flex space-x-4">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Full Demo
                </Button>

                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
                  <Code className="w-4 h-4 mr-2" />
                  View Source
                </Button>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      isPlaying ? "bg-green-500 animate-pulse" : "bg-gray-700"
                    }`}
                  >
                    <Play className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-gray-400">{isPlaying ? "Demo Running..." : "Click Play to Start Demo"}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>Interactive Demo</span>
                <span>Full Screen Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Impressed? Let's Build Something Together</h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              These demos represent just a fraction of what's possible. Let's discuss how I can create something amazing
              for your specific needs.
            </p>

            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 font-semibold"
              onClick={() => setIsCalendarOpen(true)}
            >
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Your Project Discussion
            </Button>
          </div>
        </div>
      </div>

      <CalendarModal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </section>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MessageCircle, Zap, CheckCircle, ArrowRight, Clock, Users, Target } from "lucide-react"
import CalendarModal from "./calendar-modal"

const workflowSteps = [
  {
    step: 1,
    icon: Calendar,
    title: "Book a Discovery Call",
    description: "15-minute free consultation to understand your project needs",
    duration: "15 mins",
    action: "Schedule Now",
    details: ["Project requirements discussion", "Technical feasibility assessment", "Timeline and budget estimation"],
  },
  {
    step: 2,
    icon: MessageCircle,
    title: "Detailed Project Discussion",
    description: "Deep dive into your requirements, goals, and success metrics",
    duration: "45 mins",
    action: "After Step 1",
    details: ["Detailed scope definition", "Technology stack selection", "Project roadmap creation"],
  },
  {
    step: 3,
    icon: Zap,
    title: "Live Demo & Prototype",
    description: "See a working prototype of your core features within 48 hours",
    duration: "2 days",
    action: "Quick Turnaround",
    details: ["Core feature demonstration", "UI/UX mockups", "Technical architecture overview"],
  },
  {
    step: 4,
    icon: CheckCircle,
    title: "Project Kickoff",
    description: "Start building your solution with regular updates and milestones",
    duration: "Ongoing",
    action: "Let's Build",
    details: ["Agile development process", "Weekly progress updates", "Continuous client feedback"],
  },
]

export default function ConnectionWorkflow() {
  const [activeStep, setActiveStep] = useState(1)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">How We'll Work Together</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A streamlined process designed to get you from idea to working solution as quickly as possible
          </p>
        </div>

        {/* Workflow Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep === step.step
            const isCompleted = activeStep > step.step

            return (
              <div key={step.step} className="relative">
                {index < workflowSteps.length - 1 && (
                  <div className="absolute top-1/2 -translate-y-1/2 right-0 left-0 flex items-center justify-center">
                    <div className="w-full h-1 bg-gray-200">
                      <div
                        className={`h-1 bg-blue-500 transition-all duration-500 ease-in-out ${
                          activeStep > step.step ? "w-full" : "w-0"
                        }`}
                        style={{ width: isCompleted ? "100%" : activeStep === step.step + 1 ? "50%" : "0%" }}
                      />
                    </div>
                  </div>
                )}

                <Card
                  key={step.step}
                  className={`relative z-10 cursor-pointer transition-all duration-300 border-0 shadow-lg hover:shadow-xl ${
                    isActive
                      ? "ring-2 ring-blue-500 bg-gradient-to-br from-blue-100 to-blue-50 scale-105"
                      : "bg-white hover:bg-gray-50"
                  }`}
                  onClick={() => setActiveStep(step.step)}
                >
                  <CardContent className="p-8 text-center">
                    <div
                      className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center ${
                        isActive ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
                      } transition-all duration-300`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>

                    <div className="mt-8">
                      <div className={`text-sm font-bold mb-2 ${isActive ? "text-blue-600" : "text-gray-500"}`}>
                        STEP {step.step}
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{step.description}</p>

                      <div className="flex items-center justify-center space-x-2 mb-4">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">{step.duration}</span>
                      </div>

                      <Button
                        size="sm"
                        className={`w-full ${
                          isActive
                            ? "bg-blue-500 hover:bg-blue-600 text-white"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                        }`}
                      >
                        {step.action}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Active Step Details */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{workflowSteps[activeStep - 1].title}</h3>
              <p className="text-lg text-gray-600 mb-6">{workflowSteps[activeStep - 1].description}</p>

              <ul className="space-y-3 mb-8">
                {workflowSteps[activeStep - 1].details.map((detail, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="flex space-x-4">
                <Button
                  size="lg"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3"
                  onClick={() => setIsCalendarOpen(true)}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Start Here - Book Call
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Ask Questions
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl p-8">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Why This Process Works</h4>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Target className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Clear Expectations</div>
                    <div className="text-sm text-gray-600">No surprises, transparent communication</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Zap className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Fast Turnaround</div>
                    <div className="text-sm text-gray-600">See results within 48 hours</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Collaborative Approach</div>
                    <div className="text-sm text-gray-600">Your input shapes every decision</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gray-900 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join 50+ successful projects. Book your free discovery call and see how we can transform your idea into
              reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4"
                onClick={() => setIsCalendarOpen(true)}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Discovery Call
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 bg-transparent"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Send Message First
              </Button>
            </div>
          </div>
        </div>
        <CalendarModal isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
      </div>
    </section>
  )
}

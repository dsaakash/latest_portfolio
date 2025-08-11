"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote, TrendingUp, DollarSign } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "CEO",
    company: "AgriTech Solutions",
    image: "/placeholder.svg?height=80&width=80&text=RK",
    rating: 5,
    text: "Aakash transformed our cashew processing with his AI classification system. The 85% accuracy improvement saved us ₹2M annually. His technical expertise combined with business understanding is exceptional.",
    project: "AI Classification System",
    results: ["85% accuracy improvement", "₹2M+ annual savings", "500+ daily classifications"],
    beforeAfter: {
      before: "Manual quality control with 60% accuracy",
      after: "AI-powered system with 95% accuracy",
    },
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Founder",
    company: "StyleHub E-commerce",
    image: "/placeholder.svg?height=80&width=80&text=PS",
    rating: 5,
    text: "Our e-commerce platform built by Aakash increased conversion rates by 300%. Monthly revenue jumped to ₹50L+. The user experience is phenomenal and the AI recommendations are spot-on.",
    project: "E-commerce Platform",
    results: ["300% conversion boost", "₹50L+ monthly revenue", "10K+ active customers"],
    beforeAfter: {
      before: "Basic online store with 2% conversion",
      after: "AI-powered platform with 8% conversion",
    },
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Operations Head",
    company: "LogiMove Transport",
    image: "/placeholder.svg?height=80&width=80&text=AP",
    rating: 5,
    text: "The transport app reduced delivery times by 60% and saved ₹15L in operational costs. Real-time tracking and route optimization exceeded our expectations. Aakash delivered beyond what we imagined.",
    project: "Transport Mobile App",
    results: ["60% delivery time reduction", "₹15L+ cost savings", "2K+ active drivers"],
    beforeAfter: {
      before: "Manual dispatch with 4-hour average delivery",
      after: "Smart routing with 1.5-hour average delivery",
    },
  },
]

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentTestimonial]

  return (
    <section className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Floating Quote */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <Quote className="absolute top-10 left-10 w-24 h-24 text-blue-100 opacity-50 rotate-45" />
        <Quote className="absolute bottom-10 right-10 w-24 h-24 text-indigo-100 opacity-50 -rotate-45" />
      </div>

      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Real Results, Real Testimonials</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take my word for it. Here's what clients say about the measurable impact of working together.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left Side - Testimonial */}
                <div className="p-12 bg-gradient-to-br from-blue-50 to-indigo-50 relative">
                  <Quote className="w-12 h-12 text-blue-200 mb-6 absolute top-6 left-6" />

                  <div className="flex items-center mb-6">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current transition-transform transform hover:scale-110 motion-reduce:transform-none"
                      />
                    ))}
                  </div>

                  <blockquote className="text-xl text-gray-700 mb-8 leading-relaxed">"{current.text}"</blockquote>

                  <div className="flex items-center space-x-4">
                    <img
                      src={current.image || "/placeholder.svg"}
                      alt={current.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{current.name}</h4>
                      <p className="text-gray-600">{current.role}</p>
                      <p className="text-blue-600 font-semibold">{current.company}</p>
                    </div>
                  </div>
                </div>

                {/* Right Side - Results & Metrics */}
                <div className="p-12 bg-white">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Project Impact</h3>

                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-2">Project: {current.project}</h4>

                    <div className="space-y-4">
                      {current.results.map((result, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="font-semibold text-green-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className=" rounded-lg p-6 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">Before vs After</h4>

                    <div className="space-y-6">
                      <div className="grid grid-cols-[1fr_3fr] gap-4 items-center">
                        <div className="text-right font-semibold text-gray-700">Before:</div>
                        <div className="text-gray-700">{current.beforeAfter.before}</div>
                        <div className="h-0.5 bg-red-200 col-span-2"></div>
                      </div>

                      <div className="grid grid-cols-[1fr_3fr] gap-4 items-center">
                        <div className="text-right font-semibold text-gray-700">After:</div>
                        <div className="text-gray-700">{current.beforeAfter.after}</div>
                        <div className="h-0.5 bg-green-200 col-span-2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="rounded-full p-3 border-gray-300 hover:border-gray-900 bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? "bg-blue-500 scale-125" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="rounded-full p-3 border-gray-300 hover:border-gray-900 bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-900 rounded-2xl p-12 text-white max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Ready to Join These Success Stories?</h3>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how I can deliver similar results for your project
            </p>

            <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4">
              <DollarSign className="w-5 h-5 mr-2" />
              Get Your Project Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

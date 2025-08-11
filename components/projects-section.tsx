"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react"

const categories = ["All", "DataScience", "Mobile Apps", "Web Apps"]

const projects = [
  {
    id: 1,
    title: "Cashew Classification Project",
    category: "DataScience",
    image: "/placeholder.svg?height=300&width=400&text=Cashew+Classification",
    description: "AI-powered quality control system for cashew processing industry",
    results: {
      improvement: "85% accuracy improvement",
      impact: "₹2M+ cost savings annually",
      users: "500+ daily classifications",
    },
    technologies: ["Python", "TensorFlow", "OpenCV", "Flask"],
    link: "#",
  },
  {
    id: 2,
    title: "Ecommerce App",
    category: "Web Apps",
    image: "/placeholder.svg?height=300&width=400&text=Ecommerce+Platform",
    description: "Full-stack e-commerce solution with advanced analytics",
    results: {
      improvement: "300% conversion rate boost",
      impact: "₹50L+ monthly revenue",
      users: "10K+ active customers",
    },
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
  },
  {
    id: 3,
    title: "Transport Mobile App",
    category: "Mobile Apps",
    image: "/placeholder.svg?height=300&width=400&text=Transport+App",
    description: "Real-time GPS tracking and route optimization platform",
    results: {
      improvement: "60% delivery time reduction",
      impact: "₹15L+ operational savings",
      users: "2K+ daily active drivers",
    },
    technologies: ["React Native", "Firebase", "Google Maps"],
    link: "#",
  },
  {
    id: 4,
    title: "Recommender System",
    category: "DataScience",
    image: "/placeholder.svg?height=300&width=400&text=Recommendation+Engine",
    description: "ML-powered personalization engine for content platforms",
    results: {
      improvement: "45% engagement increase",
      impact: "₹25L+ revenue uplift",
      users: "50K+ personalized experiences",
    },
    technologies: ["Python", "Scikit-learn", "Redis", "FastAPI"],
    link: "#",
  },
  {
    id: 5,
    title: "Cricket Fantasy App",
    category: "Mobile Apps",
    image: "/placeholder.svg?height=300&width=400&text=Cricket+Fantasy",
    description: "Real-time fantasy sports platform with live scoring",
    results: {
      improvement: "200% user retention",
      impact: "₹1Cr+ tournament prizes",
      users: "25K+ fantasy players",
    },
    technologies: ["Flutter", "Node.js", "Socket.io", "MongoDB"],
    link: "#",
  },
  {
    id: 6,
    title: "DMS Web App",
    category: "Web Apps",
    image: "/placeholder.svg?height=300&width=400&text=Document+Management",
    description: "Enterprise document management with AI search",
    results: {
      improvement: "70% search efficiency",
      impact: "₹8L+ productivity gains",
      users: "1K+ enterprise users",
    },
    technologies: ["Vue.js", "Express", "PostgreSQL", "Elasticsearch"],
    link: "#",
  },
]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">My Excellent Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real projects. Real results. Real impact on businesses and users.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-none ${
                activeCategory === category
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Button size="sm" className="bg-red-500 hover:bg-red-600 rounded-full p-2">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                {/* Results Metrics */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-2" />
                    <span className="font-semibold text-green-600">{project.results.improvement}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <DollarSign className="w-4 h-4 text-blue-500 mr-2" />
                    <span className="font-semibold text-blue-600">{project.results.impact}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 text-purple-500 mr-2" />
                    <span className="font-semibold text-purple-600">{project.results.users}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

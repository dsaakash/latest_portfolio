"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, TrendingUp, Users, DollarSign, Star, Play } from "lucide-react"

const categories = ["All", "DataScience", "Mobile Apps", "Web Apps", "AI/ML"]

const projects = [
  {
    id: 1,
    title: "Cashew Classification AI System",
    category: "DataScience",
    image: "/placeholder.svg?height=300&width=500&text=AI+Classification+System",
    description: "Revolutionary AI-powered quality control system transforming cashew processing industry",
    longDescription:
      "Built an end-to-end machine learning pipeline using computer vision to classify cashew quality with 95% accuracy. Deployed on edge devices for real-time processing.",
    results: {
      improvement: "85% accuracy boost",
      impact: "₹2M+ annual savings",
      users: "500+ daily classifications",
    },
    technologies: ["Python", "TensorFlow", "OpenCV", "FastAPI", "Docker"],
    featured: true,
    demoUrl: "#",
    githubUrl: "#",
    testimonial: "This system revolutionized our quality control process",
  },
  {
    id: 2,
    title: "E-commerce Platform with AI",
    category: "Web Apps",
    image: "/placeholder.svg?height=300&width=500&text=Smart+Ecommerce+Platform",
    description: "Full-stack e-commerce solution with AI-powered recommendations and analytics",
    longDescription:
      "Complete e-commerce ecosystem with personalized recommendations, real-time inventory management, and advanced analytics dashboard.",
    results: {
      improvement: "300% conversion rate",
      impact: "₹50L+ monthly revenue",
      users: "10K+ active customers",
    },
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    featured: true,
    demoUrl: "#",
    githubUrl: "#",
    testimonial: "Our sales tripled within 3 months of launch",
  },
  {
    id: 3,
    title: "Smart Transport Mobile App",
    category: "Mobile Apps",
    image: "/placeholder.svg?height=300&width=500&text=Transport+Tracking+App",
    description: "Real-time GPS tracking and route optimization platform for logistics",
    longDescription:
      "Flutter-based mobile app with real-time tracking, route optimization, and driver management system.",
    results: {
      improvement: "60% delivery efficiency",
      impact: "₹15L+ cost reduction",
      users: "2K+ active drivers",
    },
    technologies: ["Flutter", "Firebase", "Google Maps", "Node.js"],
    featured: false,
    demoUrl: "#",
    githubUrl: "#",
    testimonial: "Delivery times reduced by half",
  },
  {
    id: 4,
    title: "AI Recommendation Engine",
    category: "AI/ML",
    image: "/placeholder.svg?height=300&width=500&text=AI+Recommendation+Engine",
    description: "Advanced ML-powered personalization engine for content platforms",
    longDescription:
      "Sophisticated recommendation system using collaborative filtering and deep learning for personalized user experiences.",
    results: {
      improvement: "45% engagement boost",
      impact: "₹25L+ revenue uplift",
      users: "50K+ personalized experiences",
    },
    technologies: ["Python", "Scikit-learn", "Redis", "FastAPI", "PostgreSQL"],
    featured: true,
    demoUrl: "#",
    githubUrl: "#",
    testimonial: "User engagement increased dramatically",
  },
]

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto">
        {/* Featured Projects Hero */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Showcasing real-world solutions that delivered measurable business impact and transformed user experiences
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {featuredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Featured
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6">{project.longDescription}</p>

                {/* Results Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    </div>
                    <div className="text-sm font-bold text-green-600">{project.results.improvement}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <DollarSign className="w-4 h-4 text-blue-500 mr-1" />
                    </div>
                    <div className="text-sm font-bold text-blue-600">{project.results.impact}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="w-4 h-4 text-purple-500 mr-1" />
                    </div>
                    <div className="text-sm font-bold text-purple-600">{project.results.users}</div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button className="flex-1 bg-gray-900 hover:bg-gray-800">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>

                {/* Client Quote */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm italic text-blue-800">"{project.testimonial}"</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* All Projects Section */}
        <div className="border-t border-gray-200 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">All Projects</h3>
            <p className="text-lg text-gray-600">Explore my complete portfolio across different domains</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gray-900 text-white shadow-lg"
                    : "border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900"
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
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <Button
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 hover:bg-gray-100"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      View Demo
                    </Button>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{project.category}</span>
                    {project.featured && (
                      <div className="flex items-center text-yellow-500">
                        <Star className="w-3 h-3 fill-current" />
                      </div>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs text-gray-500">+{project.technologies.length - 3} more</span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

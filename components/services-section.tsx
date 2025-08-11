import { Card, CardContent } from "@/components/ui/card"
import { Code, Bot, Smartphone, Rocket, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Full Stack Web Development",
    description: "Scalable, secure, and high-performance applications.",
    features: ["React/Next.js", "Node.js/Python", "Database Design", "API Development"],
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50",
  },
  {
    icon: Bot,
    title: "Agentic AI Applications",
    description: "AI agents, automation workflows, and intelligent assistants.",
    features: ["LangChain", "OpenAI Integration", "Custom AI Models", "Workflow Automation"],
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Flutter-powered cross-platform mobile experiences.",
    features: ["Cross-platform", "Native Performance", "Real-time Features", "App Store Ready"],
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-50 to-emerald-50",
  },
  {
    icon: Rocket,
    title: "Startup & Enterprise Consulting",
    description: "MVP building, idea validation, and scaling strategies.",
    features: ["MVP Development", "Technical Strategy", "Team Building", "Growth Planning"],
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-50 to-red-50",
  },
]

export default function ServicesSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 left-10 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        <div className="absolute top-20 left-32 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        <div className="absolute top-32 left-16 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        <div className="absolute top-40 left-48 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        <div className="absolute top-52 left-24 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
        <div className="absolute top-64 left-40 w-2 h-2 bg-gray-300 rounded-full opacity-30"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200 shadow-lg mb-6">
            <span className="text-sm font-semibold text-blue-600">What I Offer</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-blue-900 mb-6">
            Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive technology solutions to transform your business ideas into{" "}
            <span className="font-semibold text-blue-600">reality</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 bg-white/80 backdrop-blur-sm overflow-hidden relative"
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}
                ></div>

                <CardContent className="p-8 relative z-10">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-500 flex items-center group-hover:text-gray-600 transition-colors"
                      >
                        <div
                          className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full mr-3 group-hover:scale-125 transition-transform`}
                        ></div>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Hover Arrow */}
                  <div className="flex items-center text-gray-400 group-hover:text-blue-600 transition-all duration-300">
                    <span className="text-sm font-semibold mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn More
                    </span>
                    <ArrowRight className="w-4 h-4 transform translate-x-0 group-hover:translate-x-2 transition-transform" />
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

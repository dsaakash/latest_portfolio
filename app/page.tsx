import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import ProjectsShowcase from "@/components/projects-showcase"
import ConnectionWorkflow from "@/components/connection-workflow"
import LiveDemoSection from "@/components/live-demo-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <ProjectsShowcase />
      <ConnectionWorkflow />
      <LiveDemoSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}

import { Github, Linkedin, Mail, Phone, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-bold">AS</span>
              </div>
              <span className="text-2xl font-bold">Aakash Savant</span>
            </div>

            <p className="text-gray-300 mb-6 max-w-md">
              Transforming businesses through innovative technology solutions. From MVP to millions of users.
            </p>

            <div className="flex space-x-4">
              <a href="https://github.com/dsaakash" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/aakashsavant/" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Full Stack Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  AI/ML Solutions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Mobile Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Startup Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>savantaakash322@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>+91 9353083597</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Karnataka, India</span>
              </div>
            </div>

            <Button className="mt-6 bg-green-500 hover:bg-green-600 text-white w-full">
              <Calendar className="w-4 h-4 mr-2" />
              Book a Call
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Aakash Savant. All rights reserved. Built with passion for innovation.</p>
        </div>
      </div>
    </footer>
  )
}

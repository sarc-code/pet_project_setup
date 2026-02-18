import React from 'react'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Heart className="h-8 w-8 text-primary-500" />
              <span className="ml-2 text-xl font-bold">PetAdopt</span>
            </div>
            <p className="text-gray-300 mb-4">
              Connecting loving families with pets in need. Find your perfect companion today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Phone className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <MapPin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/browse-pets" className="text-gray-300 hover:text-white">Browse Pets</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white">About Us</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white">Contact</a></li>
              <li><a href="/faq" className="text-gray-300 hover:text-white">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">For Shelters</h3>
            <ul className="space-y-2">
              <li><a href="/shelter-register" className="text-gray-300 hover:text-white">Register Shelter</a></li>
              <li><a href="/shelter-login" className="text-gray-300 hover:text-white">Shelter Login</a></li>
              <li><a href="/resources" className="text-gray-300 hover:text-white">Resources</a></li>
              <li><a href="/guidelines" className="text-gray-300 hover:text-white">Guidelines</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 PetAdopt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

'use client'

import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary-blue">BSR</div>
            <div className="ml-2 text-sm text-gray-600">School Management</div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#features" className="text-gray-700 hover:text-primary-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-primary-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Pricing
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Contact
              </a>
              <button className="bg-primary-blue text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-dark-blue transition-colors">
                Get Started
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#features" className="text-gray-700 hover:text-primary-blue block px-3 py-2 rounded-md text-base font-medium">
                Features
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-primary-blue block px-3 py-2 rounded-md text-base font-medium">
                Pricing
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary-blue block px-3 py-2 rounded-md text-base font-medium">
                Contact
              </a>
              <button className="bg-primary-blue text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-dark-blue transition-colors w-full text-left">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
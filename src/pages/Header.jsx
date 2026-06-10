import React from 'react';
import { HeroSection } from './HeroSection';
import { Objectives } from './Objectives';
import { Clients } from './Clients';
import { Footer } from './Footer';

export default function Header() {
  return (
    <>
    <nav className="sticky top-0 z-50 bg-[#ff9311] backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Spectrum Logo" className="h-13 w-auto object-contain cursor-pointer" />
          <div className="hidden md:block border-l-2 border-spectrum-orange pl-3">
            <p className="text-xs font-bold uppercase tracking-wider text-spectrum-dark">Online Office</p>
          </div>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center space-x-8 font-medium text-sm text-gray-600">
          <a href="#home" className=" hover:shadow-md shadow-gray-200 text-spectrum-orange hover:text-spectrum-orange transition-colors">Home</a>
          <a href="#about" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">About Us</a>
          <a href="#services" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">Services</a>
          <a href="#clients" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">Our Clients</a>
          <button className="bg-[#221918] text-white cursor-pointer px-4 py-2 rounded-md hover:bg-[#204171] transition-all font-semibold shadow-md shadow-gray-200">
            Contact Us
          </button>
        </div>
      </div>
    </nav>

    <HeroSection />
    <Objectives />
    <Clients />
    <Footer />
    </>
  );
}
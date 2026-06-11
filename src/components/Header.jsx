import React from 'react';
import { Link } from "react-router-dom";



export default function Header() {
  return (
    <>
    <nav className="sticky top-0 z-50 bg-[#ff9311] backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
        <Link to="/" ><img src="/logo.png" alt="Spectrum Logo" className="h-13 w-auto object-contain cursor-pointer" /></Link>
          <div className="hidden md:block border-l-2 border-spectrum-orange pl-3">
            <p className="text-xs font-bold uppercase tracking-wider text-spectrum-dark">Online Office</p>
          </div>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center space-x-8 font-medium text-sm text-gray-600">
          <Link to="/" className=" hover:shadow-md shadow-gray-200 text-spectrum-orange hover:text-spectrum-orange transition-colors"> Home</Link>
          <Link to="/about-us" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">About Us</Link>
          <Link to="/services" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">Services</Link>
          <Link to="/clients" className=" hover:shadow-md shadow-gray-200 hover:text-spectrum-orange transition-colors">Our Clients</Link>
          <Link to="/contact-us" className=" bg-[#221918] px-4 py-2 shadow-md shadow-gray-200 rounded-md hover:text-white text-white hover:bg-[#204171] transition-colors">Contact Us</Link>
        </div>
      </div>
    </nav>
  
    </>
  );
}
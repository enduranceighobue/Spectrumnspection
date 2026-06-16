import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#204171] shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <a href="#home">
            <img
              src="/logo.png"
              alt="Spectrum Logo"
              className="h-12 w-auto"
            />
          </a>

          <div className="hidden md:block border-l-2 border-white pl-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Online Office
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 font-medium text-sm">

          <a href="#home" className="text-white">
            Home
          </a>

          <a href="#about" className="text-white">
            About Us
          </a>

          <a href="#services" className="text-white">
            Services
          </a>

          <a href="#clients" className="text-white">
            Our Clients
          </a>

          <Link
            to="/contact"
            className="border border-white text-white px-5 py-2 rounded-full hover:bg-white hover:text-[#ff9311] transition"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-20 left-0 w-full bg-[#204171] transition-all duration-300 overflow-hidden ${
          isOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col py-6">

          <a
           href="#home"
            onClick={closeMenu}
            className="px-6 py-4 text-white border-b border-white/10"
          >
            Home
          </a>

          <a href="#about"
            onClick={closeMenu}
            className="px-6 py-4 text-white border-b border-white/10"
          >
            About Us
          </a>

          <a href="#services"
            onClick={closeMenu}
            className="px-6 py-4 text-white border-b border-white/10"
          >
            Services
          </a>

          <a href="#clients"
            onClick={closeMenu}
            className="px-6 py-4 text-white border-b border-white/10"
          >
            Our Clients
          </a>

          <div className="px-6 pt-6">
            <Link
              to="/contact"
              onClick={closeMenu}
              className="block text-center border border-white text-white py-3 rounded-full"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}
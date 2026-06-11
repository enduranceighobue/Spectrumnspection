
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function HeroSection() {

    const images = [
  "/Lab2.jpg",
  "/labSpectrum.jpg",
  "/vess.jpg",
];

const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
    <section id="home" className="relative bg-spectrum-slate py-20 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Copy / Brand Objectives */}
        <div className="lg:col-span-5 z-10">
          <span className="text-spectrum-orange font-bold uppercase tracking-widest text-xs block mb-3">
          The oil and gas industry's trusted partner!
          </span>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-sp leading-tight mb-6 bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918] bg-clip-text text-transparent">
            Precision Inspection, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-spectrum-orange to-amber-600">
              Uncompromised Safety.
            </span>
          </h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Spectrum Inspection Services Ltd is engineered to ensure client satisfaction through pristine quality control, calibrations, and sustainable resource development.
          </p>
          <div className="flex space-x-4">
            <a href="#services" className="bg-spectrum-orange text-white px-6 py-3 rounded-md font-bold hover:shadow-lg hover:shadow-orange-200 transition-all">
              Our Services
            </a>
            <a href="/about-us" className="bg-white text-spectrum-dark border border-gray-200 px-6 py-3 rounded-md font-bold hover:bg-gray-50 transition-all">
              Core Mission
            </a>
          </div>
        </div>

        {/* Modern Image Mosaic Grid */}
        <div className="lg:col-span-7 relative grid grid-cols-12 gap-4">
          <div className="col-span-8 overflow-hidden rounded-2xl shadow-xl group">
            <img
  src="/Lab2.jpg"
  alt="Main Lab"
  onClick={() => setSelectedImage(0)}
  className="w-full h-80 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
/>
          </div>
          <div className="col-span-4 overflow-hidden rounded-2xl shadow-xl group">
            <img
  src="/labSpectrum.jpg"
  alt="Testing"
  onClick={() => setSelectedImage(1)}
  className="w-full h-72 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
/>
          </div>
          <div className="col-span-4 overflow-hidden rounded-2xl shadow-xl group">
            <img
  src="/vess.jpg"
  alt="Offshore Vessel"
  onClick={() => setSelectedImage(2)}
  className="w-full h-48 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
/>
          </div>
          <div className="col-span-8 overflow-hidden rounded-2xl  shadow-xl bg-gradient-to-br from-spectrum-dark to-gray-800 p-8 text-white  flex flex-col justify-between">
            <h3 className="text-spectrum-orange font-bold text-sm tracking-widest uppercase">Our Vision</h3>
            <p className="text-sm text-gray-300 leading-relaxed mt-2">
              "To remain the first choice provider of petroleum Quality Control, Inspection, Calibrations, Training and Environmental Consulting, providing world class services through modern technology."
            </p>
          </div>
        </div>

      </div>
      
    </section>
    {selectedImage !== null && (
  <div
    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="relative max-w-5xl w-full px-8"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close */}
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute top-4 right-4 text-white z-10"
      >
        <X size={32} />
      </button>

      {/* Previous */}
      <button
        onClick={() =>
          setSelectedImage(
            (selectedImage - 1 + images.length) % images.length
          )
        }
        className="absolute left-0 top-1/2 -translate-y-1/2 text-white"
      >
        <ChevronLeft size={40} />
      </button>

      {/* Image */}
      <img
        src={images[selectedImage]}
        alt=""
        className="w-full max-h-[85vh] object-contain rounded-lg"
      />

      {/* Next */}
      <button
        onClick={() =>
          setSelectedImage(
            (selectedImage + 1) % images.length
          )
        }
        className="absolute right-0 top-1/2 -translate-y-1/2 text-white"
      >
        <ChevronRight size={40} />
      </button>
    </div>
  </div>
)}
</>
  );
}
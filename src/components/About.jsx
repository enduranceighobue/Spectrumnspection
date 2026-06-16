import React from "react";
import {
  Target,
  Eye,
  ShieldCheck,
  BadgeCheck,
  Globe2,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";


export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 px-6 lg:px-16 bg-gradient-to-br from-slate-50 via-orange-50 to-blue-50">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Image */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#ff9311] to-[#204171] rounded-3xl blur-2xl opacity-20"></div>

          <img
            src="/labb.jpg" // Replace with your image
            alt="Spectrum Inspection Services"
            className="relative w-full h-[500px] object-cover rounded-3xl shadow-2xl"
          />
        </div>

        {/* Right Content */}
        <div className="space-y-3">

          <span className="inline-block px-4 py-1 mx-5 rounded-full bg-orange-100 text-[#ff9311] font-semibold text-sm ">
            About Spectrum
          </span>

          <h2 className="text-xl lg:text-2xl mx-8 font-bold text-slate-900 leading-tight mb-8">
            Driven by Quality.
            <br />
            <span className="text-[#ff9311]">
              Guided by Integrity.
            </span>
          </h2>

          {/* Mission */}
          <div className="flex gap-4 ">
            <div className="w-14 h-14 flex items-center justify-center">
              <Target className="text-[#ff9311] mb-6.5" size={20} />
            </div>

            <div>
              <h3 className="text-md font-bold text-slate-900 mb-2">
                Our Mission
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Spectrum Inspection Services Ltd is in business to
                ensure customer satisfaction through the provision of
                quality services delivered with a strong commitment
                to safety, environmental responsibility, and the
                sustainable development of resources.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="flex gap-4 ">
            <div className="w-14 h-14 flex items-center justify-center ">
              <Eye className="text-[#204171] mb-6.5" size={20} />
            </div>

            <div>
              <h3 className="text-md font-bold text-slate-900 mb-2">
                Our Vision
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Our aim is to remain the first choice provider of
                Petroleum Quality Control, Petroleum Inspection,
                Calibration Services, Training, and Environmental
                Consulting by delivering world-class services
                through modern technology.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-2 gap-4 mb-10">

            <div className="flex items-center gap-3 p-4 rounded-xl  shadow-sm">
              <BadgeCheck className="text-[#ff9311]" size={20} />
              <span className="font-medium text-slate-700">
                Quality Assured
              </span>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl shadow-sm">
              <ShieldCheck className="text-green-600" size={20} />
              <span className="font-medium text-slate-700">
                Safety Committed
              </span>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl  shadow-sm">
              <Globe2 className="text-blue-600" size={20} />
              <span className="font-medium text-slate-700">
                Global Standards
              </span>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl  shadow-sm">
              <Lightbulb className="text-amber-500" size={20} />
              <span className="font-medium text-slate-700">
                Innovation Driven
              </span>
            </div>

          </div>

          {/* Button */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#204171] text-white px-4 py-2 rounded-full font-semibold hover:bg-[#163154] transition-all duration-300"
          >
            <ArrowRight size={18} />
            Learn More About Us
          </Link>

        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { 
  BeakerIcon, 
  ShieldCheckIcon, 
  ScaleIcon, 
  ClipboardDocumentCheckIcon, 
  AcademicCapIcon, 
  WrenchScrewdriverIcon 
} from '@heroicons/react/24/outline'; // Optional: npm install @heroicons/react

export default function AboutUs() {
  // Organized the scattered words from your image into logical, high-end capabilities
  const capabilities = [
    {
      title: "Petroleum & Product Analysis",
      description: "State-of-the-art laboratory testing, product analysis, and advanced sample retention services.",
      icon: BeakerIcon,
    },
    {
      title: "Cargo & Marine Superintendence",
      description: "Comprehensive cargo superintendence, including vessel draft surveys and meticulous bunker surveys.",
      icon: ShieldCheckIcon,
    },
    {
      title: "Calibration & Pressure Testing",
      description: "Precision calibration, pressure testing, and specialized equipment supply and installation.",
      icon: WrenchScrewdriverIcon,
    },
    {
      title: "Stock Monitoring & Logistics",
      description: "Rigorous stock monitoring, trucking supervision, and accurate tank dipping measurements.",
      icon: ScaleIcon,
    },
    {
      title: "Demurrage & Investigations",
      description: "Expert demurrage investigations and general product sampling to protect your financial interests.",
      icon: ClipboardDocumentCheckIcon,
    },
    {
      title: "Technical Training Services",
      description: "Industry-standard training programs built around continuous operational improvement.",
      icon: AcademicCapIcon,
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans antialiased">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-r lg:bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-900 text-white py-24 px-6 md:px-12 text-center overflow-hidden">
        {/* Subtle decorative background element */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-700/20 via-transparent to-transparent opacity-50"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">Spectrum Inspection Services Limited</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mt-3 mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Committed to Continual Improvement
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Delivering world-class inspection, testing, and verification services to the global energy and petroleum sectors with unwavering precision.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & LIVE MISSION */}
      <section className="max-w-7xl mx-auto py-20 px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="w-12 h-1 bg-blue-600 rounded"></div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Setting the Benchmark for Global Inspection Standards
          </h2>
          <p className="text-slate-600 leading-relaxed">
            At Spectrum Inspection Services Limited, we understand that accuracy isn't just a metric—it's the core foundation of your operations. Our expert inspectors and lab technicians operate with uncompromising integrity to ensure your cargo, equipment, and products meet strict regulatory compliance.
          </p>
          <p className="text-slate-600 leading-relaxed">
            From the initial sample retention to heavy marine vessel draft surveys, we deploy modern methodology and technical expertise to safeguard your assets and mitigate downstream risk.
          </p>
        </div>
        
        {/* Sleek replacement for the old lab picture */}
        <div className="relative group overflow-hidden rounded-2xl shadow-xl bg-slate-900 aspect-video md:aspect-square lg:aspect-video">
          <img 
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80" 
            alt="Modern Laboratory Inspection" 
            className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-xs uppercase tracking-widest text-blue-400 font-medium mb-1">Operational Excellence</p>
            <p className="text-lg font-semibold">ISO Compliant Facilities & Certified Specialists</p>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES GRID (Replaces the messy word cloud) */}
      <section className="bg-white py-20 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Our Core Capabilities</h2>
            <p className="text-slate-500 mt-3">
              Comprehensive technical inspection and verification structures built around absolute accuracy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="p-8 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-white hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/[0.04] transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center mb-6 transition-colors duration-300">
                      {Icon ? <Icon className="w-6 h-6" /> : <span className="font-bold">✓</span>}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Subtle link cue replacing the old explode effect */}
                  <div className="mt-6 flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TRUST STRIP / STATS */}
      <section className="max-w-7xl mx-auto py-16 px-6 md:px-12 text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-gradient-to-r from-blue-900 to-indigo-950 rounded-2xl p-10 text-white shadow-lg">
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-blue-400">99.9%</div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Accuracy Rating</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-blue-400">24/7</div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Superintendence</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-blue-400">100%</div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">ISO Aligned</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-blue-400">10+</div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Years Excellence</div>
          </div>
        </div>
      </section>

    </div>
  );
}
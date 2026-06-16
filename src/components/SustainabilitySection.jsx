import React from "react";
import {
  ShieldCheck,
  Globe,
  Recycle,
} from "lucide-react";

export default function SustainabilitySection() {
  const items = [
    {
      icon: <ShieldCheck size={18} />,
      title: "Safety First Culture",
      description:
        "Zero-harm commitment embedded in every operation with rigorous safety protocols and continuous improvement systems that protect our people, partners, and communities.",
      stat: "Zero",
      label: "Lost Time Incidents",
    },
    {
      icon: <Globe size={18} />,
      title: "Environmental Stewardship",
      description:
        "Proactive environmental management exceeding regulatory requirements through innovative monitoring, waste reduction, & ecosystem protection in all project sites.",
      stat: "100%",
      label: "Compliance Rate",
    },
    {
      icon: <Recycle size={18} />,
      title: "Sustainable Development",
      description:
        "Integrating sustainability into core business strategy by balancing economic growth with environmental responsibility and social progress for long-term value creation.",
      stat: "15+",
      label: "Years of Impact",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          
          {/* Left */}
          <div>
            <p className="text-[11px] uppercase dm-sans tracking-[0.25em] text-teal-600 font-semibold mb-5">
              Sustainability
            </p>

            <h2 className="text-4xl md:text-5xl cormorant lg:text-6xl font-bold leading-tight">
              Committed to a
              <br />
              <span className="text-teal-700">
                Sustainable Future
              </span>
            </h2>
          </div>

          {/* Right */}
          <div className="flex items-start">
            <p className="text-gray-600 leading-8 dm-sans text-base max-w-lg">
              We integrate environmental responsibility, safety excellence,
              and sustainable development into every aspect of our operations,
              ensuring we protect both people and planet while delivering
              exceptional service.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl cormorant p-8 hover:shadow-lg transition duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-teal-50 cormorant text-teal-700 flex items-center justify-center mb-8">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold cormorant text-gray-900 mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-7 dm-sans text-sm mb-12">
                {item.description}
              </p>

              {/* Stat */}
              <div>
                <h4 className="text-5xl dm-sans font-bold text-teal-700 ">
                  {item.stat}
                </h4>

                <p className="text-gray-500 text-sm">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Image Section */}
       <div className="mt-10">
  <div className="relative overflow-hidden rounded-3xl">
    
    {/* Image */}
    <img
      src="/nature.jpg"
      alt="Environmental Sustainability"
      className="w-full h-[450px] md:h-[550px] object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/40"></div>

    {/* Text Content */}
    <div className="absolute inset-0 flex items-center">
      <div className="max-w-2xl px-8 md:px-16">
        <p className="text-[9px] uppercase tracking-[0.25em] dm-sans text-green-300 font-semibold mb-4">
          Spectrum Inspection Services Environmental Sustainability Commitment
        </p>

        <h3 className="text-2xl md:text-5xl font-bold cormorant text-white mb-6 leading-tight">
          Environmental Responsibility
          <br />
          in Action
        </h3>

        <p className="text-gray-200 text-base md:text-lg dm-sans leading-8">
          Our environmental consulting services help petroleum operators
          minimize ecological impact while maintaining operational excellence.
        </p>
      </div>
    </div>

  </div>
</div>

      </div>
    </section>
  );
}
import {
  ShieldCheck,
  RefreshCw,
  BarChart,
  Globe,
  HelpCircle,
} from "lucide-react";

import  SustainabilitySection  from "./SustainabilitySection";

export function Objectives() {
  const points = [
    {
      icon: <RefreshCw size={24} />,
      title: "Sustained Improvement",
      desc: "Continuous execution and evolution through integrated client interfaces at all times.",
    },
    {
      icon: <BarChart size={24} />,
      title: "Market Trends",
      desc: "Deeply understanding the ever-changing specialized needs of our clients and market patterns.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Highest Ethics",
      desc: "Responding swiftly with high-quality services in an incredibly flexible and ethically sound manner.",
    },
    {
      icon: <Globe size={24} />,
      title: "Global Innovation",
      desc: "Keeping fully up to date with modern technical and innovative ideas across the globe.",
    },
    {
      icon: <HelpCircle size={24} />,
      title: "International Compliance",
      desc: "Total awareness of international regulations regarding Quality, Inspection, Calibration, and Environmental Management.",
    },
  ];

  return (
    <>
    <section
      id="services"
      className="relative py-24 overflow-hidden bg-gradient-to-b from-white to-spectrum-slate"
    >
      <div className="max-w-7xl mx-auto mb-16 px-6 text-center">
         <div className="mt-6 flex flex-col items-center">
                            <span className="text-[#204171] font-semibold uppercase tracking-[0.2em] text-sm">
                                What We Are
                            </span>

                            <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918]" />
        <h2 className="text-4xl font-extrabold text-spectrum-dark mt-3">
          Comprehensive Services
        </h2>
        </div>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Delivering world-class inspection, calibration, environmental and
          quality assurance services through innovation and operational
          excellence.
        </p>
      </div>
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-white to-transparent z-10"></div>

<div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

      <div className="relative">
        <div className="flex animate-marquee gap-8 w-max hover:[animation-play-state:paused]">
          {[...points, ...points].map((p, idx) => (
            <div
              key={idx}
              className="w-[350px] flex-shrink-0 rounded-3xl bg-[#ffffcc] backdrop-blur-xl border border-white shadow-xl p-8 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-spectrum-orange to-amber-500 text-white flex items-center justify-center mb-6 shadow-lg">
                {p.icon}
              </div>

              <h3 className="text-xl font-bold text-spectrum-dark mb-4">
                {p.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <SustainabilitySection />
    </>
  );
}
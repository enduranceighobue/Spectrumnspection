import { useState, useEffect } from "react";
import Counter from "../components/Counter";
import  About  from "./About";
import { Link } from "react-router-dom";


// import { ChevronLeft, ChevronRight } from "lucide-react";

export function HeroSection() {
  const slides = [
    "/Lab2.jpg",
    "/labSpectrum.jpg",
    "/vess.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // const prevSlide = () => {
  //   setCurrentSlide(
  //     (prev) => (prev - 1 + slides.length) % slides.length
  //   );
  // };

  return (
    <>
      <section
        id="home"
        className="relative h-screen min-h-[700px] overflow-hidden"
      >
        {/* Background Images */}
        {slides.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index
                ? "opacity-100"
                : "opacity-0"
              }`}
          >
            <img
              src={image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
  <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full -translate-y-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="inline-flex items-center text-orange-400 font-bold uppercase dm-sans border border-orange-400 px-3 py-1 rounded-full text-[8px] sm:text-xs md:text-sm w-fit">
    Petroleum Quality & Inspection Services
  </span>
              <h1 className="text-white text-2xl cormorant md:text-3xl lg:text-4xl font-extrabold leading-tight mb-6">
                Precision Inspection
                <br />
                <span className="text-orange-400 cormorant">
                  Uncompromised  <span className="text-white cormorant"> Safety</span>
                </span>

              </h1>

              <p className="text-gray-200 text-base md:text-lg dm-sans mb-8 max-w-xl">
                Spectrum Inspection Services Ltd delivers world-class
                quality control, calibrations, inspections, training,
                and environmental consulting services using modern
                technology and industry best practices.
              </p>

              <div className="flex flex-col sm:flex-row  gap-4">
                <a
                  href="#services"
                  className=" bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918] hover:bg-orange-600 dm-sans text-white px-8 py-3 rounded-full font-semibold transition"
                >
                  Explore Our Services
                </a>

                <Link to="/contact"
                  
                  className="border border-white text-white dm-sans hover:bg-white hover:text-black px-8 py-3 rounded-full font-semibold transition"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        </div>

        <section className=" absolute hidden md:block bottom-0 bg-gradient-to-br from-spectrum-dark  to-spectrum-dark  ">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 ">
            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-[#ff9311]">
                <Counter end={15} suffix="+" />
              </h3>
              <p className="text-slate-400 mt-2">Years Experience</p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-[#ff9311]">
                <Counter end={1000} suffix="+" />
              </h3>
              <p className="text-slate-400 mt-2">Projects Delivered</p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-[#ff9311]">
                <Counter end={24} suffix="/7" />
              </h3>
              <p className="text-slate-400 mt-2">Client Support</p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-[#ff9311]">
                <Counter end={100} suffix="%" />
              </h3>
              <p className="text-slate-400 mt-2">
                Standards Compliance
              </p>
            </div>
          </div>
        </section>

      </section>

<About />
    </>
  );
}
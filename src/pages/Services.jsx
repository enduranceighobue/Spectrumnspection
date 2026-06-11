import { motion } from 'framer-motion';
// Optional: If you use lucide-react for icons, otherwise use your own SVGs/images
import { Boxes, Lightbulb, CheckCircle2, Puzzle, LayoutGrid } from 'lucide-react';
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";


export default function Services() {

    const location = useLocation();

    const [hoveredCard, setHoveredCard] = useState(null);

    const shakeAnimation = {
        shake: {
            x: [0, -4, 4, -4, 4, 0],
            transition: {
                duration: 0.4,
                ease: "easeInOut",
            },
        },
    };

    useEffect(() => {
        if (location.state?.serviceId) {
            const element = document.getElementById(
                location.state.serviceId
            );

            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }, 100);
            }
        }
    }, [location]);

    const services = [
        {
            id: "petroleum-testing",
            title: "Petroleum Testing Equipment Supply/Installation",
            description:
                "We supply and install petroleum testing equipment for laboratories and inspection facilities."
        },
        {
            id: "demurrage",
            title: "Demurrage Investigations",
            description:
                "We investigate demurrage claims and provide independent reports."
        },
        {
            id: "vessel-draft",
            title: "Vessels Draft Survey",
            description:
                "Professional vessel draft surveys for accurate cargo calculations."
        },
        {
            id: "cargo-superintendence",
            title: "Cargo Superintendence",
            description:
                "Independent cargo supervision services."
        },
        {
            id: "training",
            title: "Training",
            description:
                "Technical training for petroleum inspection and testing personnel."
        }
    ];

    const servicesData = [
        {
            id: 1,
            title: 'TRAINING',
            description: 'Spectrum Inspection Services limited is into human development.',
            icon: Boxes, // Replace with your custom icon asset if needed
        },
        {
            id: 2,
            title: 'PETROLEUM SURVEYING',
            description: 'we provide petroleum survey and superintendence services',
            icon: Lightbulb,
        },
        {
            id: 3,
            title: 'QUALITY CONTROL',
            description: 'Spectrum Inspection Services Limited offers Quality Control Services',
            icon: CheckCircle2,
        },
        {
            id: 4,
            title: 'CALIBRATION & PRESSURE TESTING',
            description: 'Spectrum Inspection Services Limited offers calibration and pressure testing services',
            icon: Puzzle,
        },
        {
            id: 5,
            title: 'ENGINEERING WORKS',
            description: 'we provide a comprehensive engineering works and equipment supply services',
            icon: LayoutGrid,
        },
    ];

    return (
        <>
            <div className="max-w-6xl mx-auto py-16 px-6 ">
                <div className="text-center mb-20">
                    <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918] bg-clip-text text-transparent">
                        We Offer The Best Services To You
                    </h1>

                    <p className="text-slate-700 italic mt-3 text-lg md:text-xl font-serif">
                        <span className="text-[#ff9311] text-3xl">S</span>pectrum Inspection Services Limited offers petroleum quality, quantity measurement, calibration & pressure testing services, training andenvironmental consulting in line with global best practice. Our experienced professionals help our clients to mitigate their loss thereby protecting and promoting their investments. Our activities cover the following areas:
                    </p>

                </div>

                <div className="min-h-screen bg-[#EAEAEA] py-16 px-4 flex flex-col items-center justify-center font-sans">
                    <div className="max-w-6xl w-full">

                        {/* Top Row: 3 Grid Columns */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            {servicesData.slice(0, 3).map((service) => {
                                const isActive = hoveredCard === service.id;
                                const Icon = service.icon;

                                return (
                                    <motion.div
                                        key={service.id}
                                        onMouseEnter={() => setHoveredCard(service.id)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        animate={isActive ? "shake" : ""}
                                        whileHover={isActive ? "shake" : ""}
                                        variants={shakeAnimation}
                                        className={`cursor-pointer p-8 rounded-sm shadow-sm flex flex-col items-center text-center transition-colors duration-300 min-h-[280px] justify-center ${isActive
                                            ? 'bg-[#FF9100] text-white'
                                            : 'bg-white text-[#222222]'
                                            }`}
                                    >
                                        <Icon className={`w-14 h-14 mb-5 ${isActive ? 'text-white' : 'text-black'}`} strokeWidth={1.5} />
                                        <h3 className="font-extrabold text-lg tracking-wider mb-4 uppercase">
                                            {service.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed max-w-[240px] ${isActive ? 'text-white/90' : 'text-gray-600'}`}>
                                            {service.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Bottom Row: 2 Grid Columns centered */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                            {servicesData.slice(3, 5).map((service) => {
                                const isActive = hoveredCard === service.id;
                                const Icon = service.icon;

                                return (
                                    <motion.div
                                        key={service.id}
                                        onMouseEnter={() => setHoveredCard(service.id)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        animate={isActive ? "shake" : ""}
                                        whileHover={isActive ? "shake" : ""}
                                        variants={shakeAnimation}
                                        className={`cursor-pointer p-8 rounded-sm shadow-sm flex flex-col items-center text-center transition-all duration-300 min-h-[280px] justify-center ${isActive
                                                ? "bg-[#FF9100] text-white"
                                                : "bg-white text-[#222222]"
                                            }`}
                                    >
                                        <Icon className={`w-14 h-14 mb-5 ${isActive ? 'text-white' : 'text-black'}`} strokeWidth={1.5} />
                                        <h3 className="font-extrabold text-lg tracking-wider mb-4 uppercase">
                                            {service.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed max-w-[320px] ${isActive ? 'text-white/90' : 'text-gray-600'}`}>
                                            {service.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>

                    </div>
                </div>

                {services.map((service) => (
                    <section
                        key={service.id}
                        id={service.id}
                        className="mb-16 scroll-mt-24 mt-20"
                    >
                        <h2 className="text-2xl font-bold text-[#204171] mb-4">
                            {service.title}
                        </h2>

                        <p className="text-gray-700">
                            {service.description}
                        </p>
                    </section>
                ))}
            </div>
            <Footer />
        </>
    );
}
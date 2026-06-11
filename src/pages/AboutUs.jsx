import React, { useState, useEffect } from 'react';
import { Search, Globe } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { Footer } from '../components/Footer';
import { useNavigate } from "react-router-dom";


export default function AboutUs() {
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState("");

    const services = [
        { text: 'Petroleum Testing Equipment Supply/Installation', id: 'petroleum-testing', pos: 'top-[15%] left-[13%] max-w-[220px]', color: 'text-red-600' },
        { text: 'Demurrage Investigations', id: 'demurrage-investigations', pos: 'top-[35%] left-[15%] max-w-[150px]', color: 'text-orange-600 font-medium text-sm' },
        { text: 'Vessels Draft Survey', id: 'vessels-draft-survey', pos: 'bottom-[42%] left-[12%] max-w-[120px]', color: 'text-pink-600 font-bold' },
        { text: 'Cargo Superintendence', id: 'cargo-superintendence', pos: 'bottom-[24%] left-[3%] max-w-[150px]', color: 'text-slate-900 font-black text-lg' },
        { text: 'Calibration & Pressure Testing', id: 'calibration-pressure-testing', pos: 'bottom-[69%] left-[20%] max-w-[150px]', color: 'text-blue-700 font-bold text-sm' },
        { text: 'General Product Sampling', id: 'general-product-sampling', pos: 'bottom-[25%] left-[16%] max-w-[120px]', color: 'text-indigo-800 font-bold' },
        { text: 'Training', id: 'training', pos: 'top-[15%] right-[12%]', color: 'text-green-700 font-bold text-lg' },
        { text: 'Tank Dipping', id: 'tank-dipping', pos: 'top-[25%] right-[18%] max-w-[100px]', color: 'text-pink-600 font-black text-lg' },
        { text: 'Petroleum/ Petroleum Product Analysis', id: 'petroleum-product-analysis', pos: 'top-[38%] right-[10%] max-w-[180px]', color: 'text-purple-700 font-medium' },
        { text: 'Bunker Surveys', id: 'bunker-surveys', pos: 'top-[50%] right-[4%] max-w-[100px]', color: 'text-amber-800 font-black text-lg' },
        { text: 'Sample Retention', id: 'sample-retention', pos: 'bottom-[30%] right-[18%] max-w-[120px]', color: 'text-purple-600' },
        { text: 'Stock Monitory and Trucking Supervision', id: 'stock-monitoring-trucking-supervision', pos: 'bottom-[32%] right-[5%] max-w-[180px]', color: 'text-rose-400 font-semibold text-lg' },
    ];

    const navigate = useNavigate();

    const images = [
        '/labb.jpg',
        '/labSpectrum.jpg',
        '/Lab2.jpg',
    ];

    const [currentImage, setCurrentImage] = useState(0);

    const handleSearch = (e) => {
        if (e.key !== "Enter") return;

        const match = services.find((service) =>
            service.text
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

        if (match) {
            navigate("/services", {
                state: {
                    serviceId: match.id,
                },
            });
        } else {
            alert("No matching service found");
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 3000); // changes every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="min-h-screen bg-[#fafafa] flex flex-col font-sans overflow-x-hidden">
                {/* --- HEADER --- */}
                <header className="bg-[#fafafa] px-8 py-3 flex flex-col md:flex-row justify-between items-center  shadow-sm">
                    {/* Logo Placement */}
                    <div className="flex items-center space-x-2 mb-4 md:mb-0">
                        <div className="relative flex flex-col items-center px-6 py-2  rounded-md bg-[#fafafa]">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={handleSearch}
                                    className="bg-white px-3 py-1 pr-8 text-sm w-48 focus:outline-none"
                                />
                                <Search className="absolute right-2 top-1.5 w-4 h-4 text-gray-400 cursor-pointer" />
                            </div>

                            <div className="absolute inset-0 border-t-2 bg-[#fafafa] border-r-2 border-red-600 rounded-full pointer-events-none opacity-40 scale-105"></div>
                        </div>
                    </div>

                    {/* Quicklinks, Search & Socials */}
                    <div className="flex flex-col items-end space-y-2 w-full md:w-auto">


                        <div className="flex items-center space-x-4">

                            {/* Social Icons */}
                            <div className="flex items-center space-x-2 text-gray-400 gap-4">
                                <a href="https://www.facebook.com/people/Spectrum-Inspection-Services/100055085177359/#" target="_blank" rel="noopener noreferrer">
                                    <FaFacebookF className="w-4 h-4 hover:text-blue-600 cursor-pointer" />
                                </a>
                                <a href="http://www.twitter.com/spectruminspections" target="_blank" rel="noopener noreferrer">
                                    <FaTwitter className="w-4 h-4 hover:text-blue-400 cursor-pointer" />
                                </a>
                                <a href="http://www.linkedin.com/in/spectrum-inspection-services" target="_blank" rel="noopener noreferrer">
                                    <FaLinkedinIn className="w-4 h-4 hover:text-blue-700 cursor-pointer" />
                                </a>
                                {/* <span className="text-sm font-bold hover:text-orange-500 cursor-pointer">Bē</span>
                                <Globe className="w-4 h-4 hover:text-green-600 cursor-pointer" />
                                <span className="text-sm font-bold hover:text-blue-400 cursor-pointer">S</span> */}
                            </div>
                        </div>
                    </div>
                </header>

                {/* --- MAIN HERO BODY --- */}
                <main className="flex-1 relative w-full max-w-7xl mx-auto flex flex-col items-center px-4 ">

                    {/* Company Title Header */}

                    <div className="text-center mt-4">
                        <h1 className="bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918] bg-clip-text text-transparent text-2xl md:text-4xl font-extrabold tracking-wide">
                            Spectrum Inspection Services Limited
                        </h1>

                        <p className="text-slate-700 italic mt-3 text-lg md:text-xl font-serif">
                            We are committed to continual improvement
                        </p>

                        <div className="mt-6 flex flex-col items-center">
                            <span className="text-[#204171] font-semibold uppercase tracking-[0.2em] text-sm">
                                Who We Are
                            </span>

                            <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918]" />
                        </div>
                    </div>
                    {/* Dynamic Interactive Display Frame */}
                    <div className="relative w-full max-w-7xl h-[650px] flex justify-center items-center">
                        {/* Central Image Container */}



                        <div
                            className={`
                                    bg-amber-100
                                    shadow-2xl
                                     border-4 border-white
                                     overflow-hidden
                                     transition-all duration-700 ease-in-out
                                     ${isOpen
                                    ? 'w-[450px] h-[280px]'
                                    : 'w-[800px] h-[500px]'
                                }
                                        `}
                        >
                            <div className="" />

                            <img
                                src={images[currentImage]}
                                alt="Spectrum Inspection Services"
                                className={`
                                 w-full
                                h-full
                                object-cover
                                transition-all
                                duration-700
                                ${isOpen ? 'scale-100' : 'scale-110'}
                            `}
                            />

                            <div
                                className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-20'
                                    }`}
                            />
                        </div>

                        {/* Interactive "Enter" Overlay Button */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className={`w-28 h-28 rounded-full bg-slate-100/90 hover:bg-white text-blue-900 text-xl font-bold border-4 border-slate-300/40 shadow-xl flex items-center justify-center tracking-wide transition-all duration-300 active:scale-95 ${isOpen ? 'ring-4 ring-cyan-500 bg-white scale-105' : ''
                                    }`}
                            >
                                {isOpen ? 'Close' : 'Enter'}
                            </button>
                        </div>

                        {/* --- FLOATING TEXT LINKS (POP OUT EFFECT) --- */}
                        {services.map((service, index) => (
                            <div
                                key={index}
                                onClick={() =>
                                    navigate("/services", {
                                        state: {
                                            serviceId: service.id,
                                        },
                                    })
                                }
                                className={`absolute hidden lg:block text-center cursor-pointer transition-all duration-500 ease-out transform ${service.pos} ${service.color} ${isOpen
                                    ? "opacity-100 scale-100 translate-y-0 filter blur-0 pointer-events-auto"
                                    : "opacity-0 scale-50 -translate-y-4 filter blur-sm pointer-events-none"
                                    } hover:underline hover:scale-105`}
                                style={{ transitionDelay: `${index * 40}ms` }}
                            >
                                {service.text}
                            </div>
                        ))}

                    </div>

                    {/* Fallback Layout: Show features as grid on mobile screens when active */}
                    onClick={() =>
                        navigate("/services", {
                            state: {
                                serviceId: service.id,
                            },
                        })
                    }

                </main>
            </div>
            <Footer />
        </>
    );
}
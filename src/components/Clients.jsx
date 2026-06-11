
import Counter from "../components/Counter";


export function Clients() {
    const logos = [
        "/accorn.jpg",
        "/eterna.jpg",
        "/integrated.jpg",
        "/RainoilLogo.png",
        "/obat.jpg",
        "/prudent.jpg",
        "/AARano.jpg",
    ];

    return (
        <section
            id="clients"
            className="relative py-24 overflow-hidden bg-gradient-to-br from-spectrum-dark via-slate-900 to-black"
        >
            {/* Background Glow */}
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-spectrum-orange/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-amber-500/10 blur-[120px] rounded-full" />

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-spectrum-orange uppercase tracking-[0.3em] text-xs font-bold">
                        Trusted Partnerships
                    </span>

                    <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-4">
                        Companies That Trust Our Expertise
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
                        Delivering inspection, calibration, environmental consulting and
                        quality assurance services to leading organizations across the
                        energy and industrial sectors.
                    </p>
                </div>

                {/* Moving Logos */}
                <div className="relative overflow-hidden">
                    <div className="flex animate-marquee gap-8 w-max hover:[animation-play-state:paused]">
                        {[...logos, ...logos].map((logo, index) => (
                            <div
                                key={index}
                                className="group flex-shrink-0 w-[220px] h-[140px] rounded-3xl bg-white p-4 shadow-xl hover:-translate-y-2 transition-all duration-500"
                            >
                                <img
                                    src={logo}
                                    alt="Client Logo"
                                    className="w-full h-full object-contain rounded-2xl"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
                    <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
                </div>

                {/* Trust Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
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
            </div>
        </section>
    );
}
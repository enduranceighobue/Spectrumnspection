import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, User, FileText } from 'lucide-react';
import { Footer } from "../components/Footer";
import Nav from "../components/Nav";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form logic here
    console.log('Form Submitted:', formData);
  };

  return (
    <>
    <div className="min-h-screen bg-[#F4F5F7] mt-25 text-[#222222] font-sans antialiased">
      <Nav />
      {/* Navigation Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center space-x-2 text-xs uppercase tracking-wider text-gray-400">
         <a href="/" className="hover:text-[#FF9100] cursor-pointer transition-colors">Home</a>
          <span>/</span>
          <span className="text-gray-800 font-semibold">Contact Us</span>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        {/* Main Split Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[650px]">
          
          {/* LEFT PANEL: The Immersive Side Image & Office Info (5 Columns) */}
          <div className="lg:col-span-5 relative bg-neutral-100 text-white flex flex-col justify-between p-8 md:p-12 overflow-hidden">
            {/* Background Image with subtle premium dark overlay */}
            <div className="absolute inset-0 z-0">
              <img 
                src="/contact.jpg" 
                alt="Our Lagos Office Building" 
                className="w-full h-full object-cover opacity-35 filter brightness-90 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/70 to-transparent" />
              {/* Corner abstract geometric touch using your brand's orange */}
              <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-[#FF9100] opacity-20 blur-3xl" />
            </div>

            {/* Panel Content (Sits above background image) */}
            <div className="relative z-10">
              <span className="text-md font-bold uppercase tracking-widest text-[#FF9100] bg-gradient-to-r from-[#204171] via-[#ff9311] to-[#221918] bg-clip-text text-transparent px-3 py-1 rounded-full border border-[#FF9100] ">
                HQ Location
              </span>
              <h2 className="text-3xl font-black tracking-tight uppercase mt-4 mb-2">
                Our Lagos Office
              </h2>
              <p className="text-white text-sm max-w-xs leading-relaxed">
                Visit our main facility building or get in touch through our commercial department channels.
              </p>
            </div>

            {/* Quick Contact Info Strip at the bottom */}
            <div className="relative z-10 space-y-6 pt-12 lg:pt-0">
              <div className="flex items-start space-x-4">
                <div className="p-2 rounded bg-white/5 border border-white/10 text-[#FF9100] mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Office Building Address</h4>
                  <p className="text-sm text-neutral-200 mt-0.5">Spectrum House, Laboratory Lane, Apapa, Lagos, Nigeria.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 rounded bg-white/5 border border-white/10 text-[#FF9100] mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Call Operations</h4>
                  <p className="text-sm text-neutral-200 mt-0.5">+234 (0) 1 234 5678</p>
                </div>
              </div>
            </div>
          </div>


          {/* RIGHT PANEL: Modern Clean Input Form (7 Columns) */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
                Send Us A Message
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Required fields are securely marked. We typically respond within 24 business hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1: Name & Email Split */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="relative">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                    Your Name <span className="text-[#FF9100]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-gray-50/50 pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                    Your Email <span className="text-[#FF9100]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-gray-50/50 pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Subject & Phone Split */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                    Subject
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Laboratory Analysis Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full bg-gray-50/50 pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="+234..."
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-gray-50/50 pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Big Message Area */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your structural or survey analysis needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-gray-50/50 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#FF9100] hover:bg-[#e07f00] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 flex items-center justify-center space-x-2 transition-all group duration-150"
              >
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
    <Footer />
    </>
  );
}
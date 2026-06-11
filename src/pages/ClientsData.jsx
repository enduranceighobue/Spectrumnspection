import React, { useState } from 'react';
import { Search, Building2, MapPin, ChevronRight } from 'lucide-react';
import { Footer } from "../components/Footer";


const clientsData = [
  // Column 1 from screen.png / screencapture-spectruminspectionservices...
  { name: 'Royal Oil Ltd', category: 'Energy & Logistics' },
  { name: 'Acytype Ltd', category: 'Laboratory Analysis' },
  { name: 'Bovas & Company Limited', category: 'Energy & Logistics' },
  { name: 'Imad Oil & Gas Ltd', category: 'Petroleum Services' },
  { name: 'AA RANO Ltd', category: 'Energy & Logistics' },
  { name: 'Cast Petroleum ltd', category: 'Petroleum Services' },
  { name: 'Proplus Energy Ltd', category: 'Energy & Logistics' },
  { name: 'Total Nig Plc', category: 'Major Partner' },
  { name: 'Fatgbems Petroleum company', category: 'Petroleum Services' },
  
  // Column 2 from screen
  { name: 'Ascon & Company Limited', category: 'Laboratory Analysis' },
  { name: 'Danium Energy ltd', category: 'Energy & Logistics' },
  { name: 'Matrix Energy Limited', category: 'Energy & Logistics' },
  { name: 'Bovas Company', category: 'Petroleum Services' },
  { name: 'Prudent Energy & Services Ltd', category: 'Energy & Logistics' },
  { name: 'Rahamaniyya Petroleum & Gas Ltd', location: 'Apapa', category: 'Petroleum Services' },
  { name: 'Kata TMS', category: 'Laboratory Analysis' },
  { name: 'Swift Petroleum Ltd', category: 'Petroleum Services' },
  { name: 'Capital Oil & Gas Ltd', category: 'Energy & Logistics' },
  
  // Column 3 from screen
  { name: 'Obat Oil & Petroleum Limited', category: 'Petroleum Services' },
  { name: 'Integrated Oil and Gas Limited', category: 'Energy & Logistics' },
  { name: 'Heyden Petroleum Limited', category: 'Petroleum Services' },
  { name: 'Deejones Petroleum Ltd', category: 'Petroleum Services' },
  { name: 'Sahara Group Ltd', category: 'Major Partner' },
  { name: 'Rain oil Ltd', category: 'Petroleum Services' },
  { name: 'Televeras Ltd', category: 'Energy & Logistics' },
  { name: 'Squa Inspection Services Limited', category: 'Laboratory Analysis' }
];

export default function ClientsData() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clientsData.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <div className="min-h-screen bg-[#F8F9FA] text-[#222222] font-sans antialiased">
      
      {/* Navigation Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center space-x-2 text-xs uppercase tracking-wider text-gray-400">
       <a href="/" className="hover:text-[#FF9100] cursor-pointer transition-colors">Home</a>
          <span>/</span>
          <span className="text-gray-800 font-semibold">Our Clients</span>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Header and Search Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gray-200 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF9100] block mb-2">
              Partnerships & Trust
            </span>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 uppercase">
              Client Directory
            </h1>
            <p className="text-gray-500 text-sm mt-1 max-w-xl">
              We are currently working for the following organizations in the area of laboratory analysis.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-80 relative">
            <Search className="absolute left-4 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Filter by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9100] focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Directory Row List Layout (No Cards) */}
        {filteredClients.length > 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
            {filteredClients.map((client, index) => (
              <div
                key={index}
                className="group relative flex flex-col sm:flex-row sm:items-center justify-between py-4 pl-8 pr-6 hover:bg-gray-50/70 transition-all duration-200"
              >
                {/* Minimalist Slide-out Orange Indicator Indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF9100] scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-center" />

                {/* Left Side: Identity */}
                <div className="flex items-center space-x-4">
                  <div className="hidden sm:flex w-8 h-8 rounded bg-gray-50 text-gray-400 group-hover:text-[#FF9100] group-hover:bg-orange-50 items-center justify-center transition-colors">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-base group-hover:text-black transition-colors">
                      {client.name}
                    </h3>
                    {client.location && (
                      <div className="flex items-center text-xs text-gray-400 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#FF9100] mr-1" />
                        <span>{client.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Meta Label & Interaction Indicator */}
                <div className="flex items-center justify-between sm:justify-end space-x-6 mt-3 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                  <span className="text-[11px] font-medium tracking-wider uppercase text-gray-400 bg-gray-100 group-hover:bg-orange-100/60 group-hover:text-[#FF9100] px-2.5 py-1 rounded transition-colors">
                    {client.category}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all hidden sm:block" />
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-400 text-sm">No companies found matching "{searchTerm}"</p>
          </div>
        )}
      </main>
    </div>
    <Footer/>
    </>
  );
}
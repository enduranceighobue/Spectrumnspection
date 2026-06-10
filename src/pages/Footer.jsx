export function Footer() {
  return (
    <footer className="bg-[#ebebeb] text-gray-400 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-gray-800">
        
        {/* Brand/Mission Block */}
        <div className="lg:col-span-4">
          <img src="/logo.png" alt="Spectrum" className="h-15 mb-6 cursor-pointer" />
          <p className="text-xs leading-relaxed text-gray-400">
            Ensuring maximum customer satisfaction by providing stellar quality control services with a strict commitment to environmental safety.
          </p>
        </div>

        {/* Quick Contacts */}
        <div className="lg:col-span-5 space-y-4 text-sm">
          <h4 className="text-[#221918] font-bold tracking-wider text-xs uppercase mb-4 text-spectrum-orange">Head Office Contacts</h4>
          <div className="flex items-start space-x-3">
            <span className="text-spectrum-orange mt-1">📍</span>
            <p className="text-xs">4/5, Apapa - Oshodi Expressway, Coconut Bus Stop, Apapa, Lagos. (Opposite Integrated Oil & Gas Limited)</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-spectrum-orange">📞</span>
            <p className="text-xs">+234 806 401 2564, +234 708 363 3985</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-spectrum-orange">✉️</span>
            <p className="text-xs">info@spectruminspectionservices.com</p>
          </div>
        </div>

        {/* Integrated Clean Newsletter */}
        <div className="lg:col-span-3">
          <h4 className="text-[#221918] font-bold tracking-wider text-xs uppercase mb-4">Stay Connected</h4>
          <p className="text-xs text-gray-500 mb-4">Subscribe to our corporate newsletter bulletins.</p>
          <div className="flex">
            <input type="email" placeholder="Your email address" className="bg-gray-800 text-white border border-gray-700 px-4 py-2 text-xs rounded-l-md w-full focus:outline-none focus:border-spectrum-orange" />
            <button className="bg-spectrum-orange text-white px-4 rounded-r-md hover:bg-amber-600 transition-colors text-xs font-bold">Join</button>
          </div>
        </div>

      </div>

      {/* Copy */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Spectrum Inspection Services Limited. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
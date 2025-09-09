import React, { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';  




// Enhanced NavBar Component
const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-2xl border-b border-blue-100' 
        : 'bg-transparent'
    }`}>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Creative Logo */}
          <div className="flex items-center group cursor-pointer">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-3 mr-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Heart className="w-7 h-7 text-white group-hover:animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full animate-ping"></div>
            </div>
            <div>
              <h1 className={`text-3xl font-black transition-colors duration-300 ${
                scrolled 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent' 
                  : 'text-white'
              }`}>
                Healify
              </h1>
              <p className={`text-xs uppercase tracking-widest font-bold ${
                scrolled ? 'text-blue-600' : 'text-blue-200'
              }`}>
                ⚡ Medical Excellence
              </p>
            </div>
          </div>

          {/* Enhanced Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`relative px-5 py-3 transition-all duration-300 group font-semibold rounded-lg ${
                  scrolled 
                    ? 'text-gray-700 hover:text-white' 
                    : 'text-white hover:text-blue-200'
                }`}
              >
                <span className="relative z-10">{item}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 opacity-0 group-hover:opacity-100"></div>
              </a>
            ))}
            <button className="ml-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              🚀 Book Consultation
            </button>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button
            className="md:hidden relative w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative">
              {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-blue-100 rounded-b-2xl shadow-2xl mb-4">
            <div className="py-6 space-y-2">
              {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-6 py-4 text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 font-semibold rounded-lg mx-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="px-6 pt-4">
                <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-2xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg">
                  🚀 Book Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;  
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Shield,Award, CheckCircle, Clock } from 'lucide-react'; 
import AnimatedBackground from './AnimatedBackground';
import { Heart } from 'lucide-react';

// Enhanced Footer Component
const Footer = () => {
  const socialIcons = [
    { icon: Facebook, color: "hover:text-blue-500" },
    { icon: Twitter, color: "hover:text-cyan-500" },
    { icon: Instagram, color: "hover:text-pink-500" },
    { icon: Linkedin, color: "hover:text-blue-600" }
  ];

  return (
    <AnimatedBackground>
      <footer id="contact" className="relative py-20">
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Enhanced Company Info */}
            <div className="space-y-6">
              <div className="flex items-center group cursor-pointer">
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl p-3 mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white">Healify</h3>
                  <p className="text-sm text-blue-300 uppercase tracking-wide font-bold">
                    💙 Medical Excellence
                  </p>
                </div>
              </div>
              
              <p className="text-blue-100 leading-relaxed">
                Providing exceptional healthcare services with compassion, expertise, 
                and cutting-edge medical technology for over 15 years. Your health is our mission.
              </p>
              
              <div className="flex space-x-4">
                {socialIcons.map((social, index) => (
                  <div
                    key={index}
                    className={`w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20 cursor-pointer transition-all duration-300 ${social.color} hover:bg-white/20 hover:scale-110`}
                  >
                    <social.icon className="w-5 h-5" />
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Services Section */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                🏥 Our Services
              </h4>
              <ul className="space-y-4">
                {[
                  { name: "Cardiology", icon: "❤️" },
                  { name: "Neurology", icon: "🧠" },
                  { name: "Emergency Care", icon: "🚨" },
                  { name: "Pediatrics", icon: "👶" },
                  { name: "Eye Care", icon: "👁️" }
                ].map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="flex items-center text-blue-200 hover:text-white transition-colors duration-300 group"
                    >
                      <span className="mr-2 group-hover:animate-bounce">{service.icon}</span>
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Quick Links */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                ⚡ Quick Links
              </h4>
              <ul className="space-y-4">
                {[
                  { name: "Home", icon: "🏠" },
                  { name: "About Us", icon: "ℹ️" },
                  { name: "Services", icon: "🩺" },
                  { name: "Doctors", icon: "👨‍⚕️" },
                  { name: "Contact", icon: "📞" }
                ].map((link, index) => (
                  <li key={index}>
                    <a 
                      href={`#${link.name.toLowerCase().replace(' ', '')}`}
                      className="flex items-center text-blue-200 hover:text-white transition-colors duration-300 group"
                    >
                      <span className="mr-2 group-hover:animate-bounce">{link.icon}</span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Contact Info */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                📞 Contact Info
              </h4>
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-start text-blue-100">
                    <MapPin className="w-5 h-5 text-cyan-300 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">📍 Main Campus</p>
                      <p>123 Healthcare Boulevard</p>
                      <p>Medical District, MD 12345</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center text-blue-100">
                    <Phone className="w-5 h-5 text-cyan-300 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white">📞 Emergency: +1 (512) 555-2900</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center text-blue-100">
                    <Mail className="w-5 h-5 text-cyan-300 mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white">✉️ contact@healify.com</p>
                    </div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-xl p-4 border border-green-400/30">
                  <div className="flex items-center text-green-200">
                    <Clock className="w-5 h-5 text-green-300 mr-3 animate-pulse" />
                    <div>
                      <p className="font-semibold text-green-100">🟢 Open 24/7</p>
                      <p className="text-sm">Emergency services always available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Bottom Section */}
          <div className="border-t border-white/20 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <p className="text-blue-200">
                  © 2024 Healify Medical Center. All rights reserved.
                </p>
                <p className="text-sm text-blue-300 mt-1">
                  🏥 Excellence in Healthcare • 💙 Caring for Your Health
                </p>
              </div>
              
              <div className="flex space-x-6">
                <a href="#" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Privacy Policy
                </a>
                <span className="text-blue-400">•</span>
                <a href="#" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Terms of Service
                </a>
                <span className="text-blue-400">•</span>
                <a href="#" className="text-blue-200 hover:text-white transition-colors text-sm">
                  Medical Disclaimer
                </a>
              </div>
            </div>
            
            {/* Trust Badges */}
            <div className="flex justify-center space-x-8 mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center text-blue-200 text-sm">
                <Shield className="w-4 h-4 mr-2 text-green-400" />
                🛡️ HIPAA Compliant
              </div>
              <div className="flex items-center text-blue-200 text-sm">
                <Award className="w-4 h-4 mr-2 text-yellow-400" />
                🏆 Accredited Hospital
              </div>
              <div className="flex items-center text-blue-200 text-sm">
                <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                ✅ Licensed Physicians
              </div>
            </div>
          </div>
        </div>
      </footer>
    </AnimatedBackground>
  );
};


export default Footer;
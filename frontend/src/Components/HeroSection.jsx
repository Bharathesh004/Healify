import React, { useState, useEffect } from 'react';
import { User, Stethoscope, Heart, Brain, Zap, ArrowRight, Play } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';


// Enhanced HeroSection Component
const HeroSection = () => {
  const [currentStat, setCurrentStat] = useState(0);
  const stats = [
    { number: '50K+', label: 'Patients Healed', icon: '❤️' },
    { number: '200+', label: 'Expert Doctors', icon: '👨‍⚕️' },
    { number: '24/7', label: 'Emergency Care', icon: '🚨' },
    { number: '15+', label: 'Years Excellence', icon: '🏆' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatedBackground className="min-h-screen">
      <section id="home" className="relative min-h-screen flex items-center">
        <div className="relative container mx-auto px-4 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Enhanced Left Content */}
            <div className="text-white space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 animate-pulse">
                  <Zap className="w-5 h-5 mr-2 text-cyan-300" />
                  <span className="font-semibold text-cyan-200">🌟 Premium Healthcare Experience</span>
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                  <span className="block text-white">
                    Your Health,
                  </span>
                  <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                    Our Priority
                  </span>
                  <span className="block text-4xl lg:text-5xl mt-4 text-blue-200">
                    Excellence in Care 💙
                  </span>
                </h1>
              </div>

              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl">
                Experience world-class medical care with our team of expert physicians, 
                cutting-edge technology, and personalized treatment plans designed 
                specifically for your health and wellness journey.
              </p>

              {/* Dynamic Stats Display */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-black text-white">
                      {stats[currentStat].number}
                    </div>
                    <div className="text-blue-200 font-semibold">
                      {stats[currentStat].label}
                    </div>
                  </div>
                  <div className="text-4xl animate-bounce">
                    {stats[currentStat].icon}
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  {stats.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        index === currentStat ? 'w-8 bg-cyan-300' : 'w-2 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center">
                  💙 Book Appointment Now
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group border-2 border-white/70 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-900 transition-all duration-300 backdrop-blur-lg flex items-center justify-center">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Virtual Tour
                </button>
              </div>
            </div>

            {/* Enhanced Right Content */}
            <div className="relative">
              <div className="relative bg-white/90 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30">
                {/* Doctor Avatar */}
                <div className="relative mb-8">
                  <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center relative overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                    <User className="w-40 h-40 text-blue-600" />
                    
                    {/* Floating Medical Icons */}
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full p-3 animate-bounce shadow-lg">
                      <Stethoscope className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute bottom-4 left-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full p-3 animate-bounce shadow-lg" style={{animationDelay: '0.5s'}}>
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute top-1/2 left-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full p-2 animate-bounce shadow-lg" style={{animationDelay: '1s'}}>
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Enhanced Service Interface */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    🩺 Quick Appointment Booking
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="relative">
                      <select className="w-full p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl text-gray-800 font-semibold focus:border-blue-400 focus:outline-none transition-colors">
                        <option value="">🏥 Select Department</option>
                        <option value="cardiology">❤️ Cardiology</option>
                        <option value="neurology">🧠 Neurology</option>
                        <option value="pediatrics">👶 Pediatrics</option>
                        <option value="emergency">🚨 Emergency Care</option>
                      </select>
                    </div>
                    
                    <div className="relative">
                      <select className="w-full p-4 bg-gradient-to-r from-cyan-50 to-blue-50 border-2 border-blue-200 rounded-xl text-gray-800 font-semibold focus:border-blue-400 focus:outline-none transition-colors">
                        <option value="">⚡ Service Type</option>
                        <option value="consultation">💬 Consultation</option>
                        <option value="checkup">🔍 Health Checkup</option>
                        <option value="emergency">🚨 Emergency</option>
                        <option value="surgery">🔬 Surgery</option>
                      </select>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-[1.02] shadow-xl">
                    🚀 Schedule Appointment
                  </button>
                  
                  {/* Status Indicator */}
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span>🟢 Online • All doctors available • Avg wait: 10 mins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse mt-2"></div>
          </div>
        </div>
      </section>
    </AnimatedBackground>
  );
};

export default HeroSection;
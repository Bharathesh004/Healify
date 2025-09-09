import React from 'react';
import { Award, Star } from 'lucide-react'; 

// Enhanced About Component
const About = () => {
  const stats = [
    { number: "15+", label: "Years of Excellence", icon: "🏆", gradient: "from-yellow-500 to-orange-500" },
    { number: "200+", label: "Expert Physicians", icon: "👨‍⚕️", gradient: "from-blue-500 to-indigo-500" },
    { number: "50K+", label: "Patients Treated", icon: "❤️", gradient: "from-red-500 to-pink-500" },
    { number: "24/7", label: "Emergency Care", icon: "🚨", gradient: "from-green-500 to-emerald-500" }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-indigo-200/20 rounded-full blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-full font-semibold">
              <Award className="w-5 h-5 mr-2" />
              🌟 About Healify
            </div>

            <h2 className="text-5xl lg:text-6xl font-black leading-tight">
              <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Trusted Healthcare
              </span>
              <br />
              <span className="text-gray-900">Since 2010 🏥</span>
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              At Healify Medical Center, we combine decades of medical expertise with 
              cutting-edge technology to provide exceptional healthcare services. Our 
              commitment to excellence and patient-centered care has made us a trusted 
              partner in health and wellness for thousands of families.
            </p>

            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`text-3xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.number}
                    </div>
                    <div className="text-2xl group-hover:animate-bounce">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-gray-700 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-xl">
              💙 Learn More About Us
            </button>
          </div>

          {/* Visual Side */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Award className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  🏆 Award-Winning Healthcare
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  Recognized nationally for excellence in patient care, medical innovation, 
                  and outstanding healthcare service delivery by leading medical organizations.
                </p>
                
                <div className="flex justify-center space-x-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">Rated 5/5 by 10,000+ patients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default About;

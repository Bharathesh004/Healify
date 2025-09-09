import React, { useState } from 'react';
import { Stethoscope, Heart, Brain, Zap, Eye, Shield, Smile, ArrowRight, CheckCircle } from 'lucide-react'; 


// Enhanced Services Component
const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Advanced Cardiology",
      description: "Comprehensive heart care with state-of-the-art diagnostic equipment and personalized treatment plans.",
      features: ["ECG & Echo", "Cardiac Surgery", "Heart Monitoring"],
      gradient: "from-red-500 to-pink-500",
      bgGradient: "from-red-50 to-pink-50",
      emoji: "❤️"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Neurology Center",
      description: "Expert neurological care for brain, spine, and nervous system disorders with cutting-edge technology.",
      features: ["Brain Imaging", "Stroke Care", "Memory Clinic"],
      gradient: "from-purple-500 to-indigo-500",
      bgGradient: "from-purple-50 to-indigo-50",
      emoji: "🧠"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Emergency Care",
      description: "24/7 emergency medical services with rapid response teams and life-saving equipment.",
      features: ["24/7 Service", "Trauma Care", "Critical Care"],
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      emoji: "🚨"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Eye Care Center",
      description: "Complete vision care services from routine eye exams to advanced surgical procedures.",
      features: ["Vision Testing", "Laser Surgery", "Contact Lenses"],
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50",
      emoji: "👁️"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Preventive Care",
      description: "Comprehensive health screenings and wellness programs to maintain optimal health.",
      features: ["Health Screening", "Vaccination", "Wellness Plans"],
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
      emoji: "🛡️"
    },
    {
      icon: <Smile className="w-8 h-8" />,
      title: "Pediatric Care",
      description: "Specialized healthcare for children in a friendly, comfortable environment.",
      features: ["Child Health", "Immunization", "Development Care"],
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-50 to-orange-50",
      emoji: "👶"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-indigo-200/30 rounded-full blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full font-semibold mb-6">
            <Stethoscope className="w-5 h-5 mr-2" />
            🏥 Our Medical Services
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Comprehensive
            </span>
            <br />
            <span className="text-gray-900">Healthcare Solutions 💙</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover our full range of medical services delivered by expert physicians 
            using the latest technology and evidence-based treatments for optimal patient outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group cursor-pointer transition-all duration-500 transform hover:scale-105"
              onMouseEnter={() => setActiveService(index)}
            >
              <div className="relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative space-y-6">
                  {/* Icon and Emoji */}
                  <div className="flex items-center justify-between">
                    <div className={`inline-flex p-4 bg-gradient-to-br ${service.gradient} rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {service.icon}
                    </div>
                    <div className="text-3xl animate-pulse">
                      {service.emoji}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors">
                      {service.description}
                    </p>

                    {/* Feature list */}
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Action button */}
                    <button className={`flex items-center text-white font-bold py-3 px-6 rounded-xl bg-gradient-to-r ${service.gradient} hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
            💙 View All Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
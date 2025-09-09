import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, User, Calendar, Shield, Award, Heart, Brain, Stethoscope, Activity, ChevronRight, Facebook, Twitter, Instagram, Linkedin, Star, Clock, Users, Zap, Eye, Smile, ArrowRight, Play, CheckCircle } from 'lucide-react';
import AnimatedBackground from './Components/AnimatedBackground';
import NavBar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import About from './Components/About'; 
import Services from './Components/Services';
import Footer from './Components/Footer'; 





// Main App Component
const App = () => {
  return (
    <div className="App">
      <NavBar />
      <HeroSection />
      <About />
      <Services />
      <Footer />
    </div>
  );
};

export default App;
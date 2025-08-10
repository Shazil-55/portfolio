import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { ArrowDown, Download, Github, Linkedin, Code, ExternalLink } from 'lucide-react';
import { mockData } from '../data/mock';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

const Hero = () => {
  const heroRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Subtle background particles
  const particles = Array.from({ length: 20 }, (_, i) => (
    <div
      key={i}
      className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 10}s`,
        animationDuration: `${15 + Math.random() * 10}s`,
      }}
    />
  ));

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
      }}
    >
      {/* Subtle animated background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`,
          }}
        />
        <div className="absolute inset-0">{particles}</div>
      </div>

      {/* Subtle geometric shapes */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-blue-500/10 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-20 w-32 h-32 border border-purple-500/10 rounded-lg rotate-45 animate-pulse" style={{animationDelay: '2s'}} />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Content Left Side */}
        <div className="space-y-8">
          {/* Professional Greeting */}
          <div className="animate-fade-in-up opacity-0" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
            <p className="text-lg text-gray-300 font-light mono mb-2">Hello, I'm</p>
          </div>

          {/* Clean Professional Name */}
          <div className="animate-fade-in-up opacity-0" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight mb-4">
              <span className="text-white">Muhammad</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Shazil Nisar
              </span>
            </h1>
          </div>

          {/* Professional Title */}
          <div className="animate-fade-in-up opacity-0" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}}>
            <h2 className="text-2xl lg:text-3xl font-semibold text-gray-300 mb-6">
              Full Stack MERN Developer & AI Enthusiast
            </h2>
          </div>

          {/* Professional Description */}
          <div className="animate-fade-in-up opacity-0" style={{animationDelay: '0.8s', animationFillMode: 'forwards'}}>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed mb-8">
              Passionate about creating innovative web applications and AI-powered solutions. 
              Experienced in building scalable, user-centric applications using modern technologies.
            </p>
          </div>

          {/* Professional CTA Buttons */}
          <div className="animate-fade-in-up opacity-0 flex flex-wrap items-center gap-4" style={{animationDelay: '1.0s', animationFillMode: 'forwards'}}>
            <Button 
              onClick={() => scrollToSection('projects')}
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              View My Work
            </Button>
            
            <Button
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="animate-fade-in-up opacity-0 flex items-center gap-4 pt-4" style={{animationDelay: '1.2s', animationFillMode: 'forwards'}}>
            <Button
              variant="ghost" 
              size="icon"
              onClick={() => window.open(mockData.personal.github, '_blank')}
              className="text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 p-3 rounded-full"
            >
              <Github className="w-6 h-6" />
            </Button>
            
            <Button
              variant="ghost" 
              size="icon"
              onClick={() => window.open(mockData.personal.linkedin, '_blank')}
              className="text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 p-3 rounded-full"
            >
              <Linkedin className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost" 
              size="icon"
              onClick={() => window.open(mockData.personal.resumeUrl, '_blank')}
              className="text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 p-3 rounded-full"
            >
              <Download className="w-6 h-6" />
            </Button>
            
            <Button
              variant="ghost" 
              size="icon"
              className="text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 p-3 rounded-full"
            >
              <Code className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Professional Image/Visual Right Side */}
        <div className="animate-fade-in-up opacity-0 flex justify-center lg:justify-end" style={{animationDelay: '1.4s', animationFillMode: 'forwards'}}>
          <div className="relative">
            {/* Profile image with professional styling */}
            <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-blue-500/20 shadow-2xl relative overflow-hidden group">
              <Avatar className="w-full h-full rounded-full">
                <AvatarImage 
                  src="/profile-image.jpg" 
                  alt="Muhammad Shazil Nisar - Full Stack Developer"
                  className="object-cover w-full h-full"
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-8xl font-bold text-white/20">
                  SN
                </AvatarFallback>
              </Avatar>
              
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-500" />
            </div>
            
            {/* Floating accent elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg rotate-12 opacity-80 animate-pulse" />
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-60 animate-pulse" style={{animationDelay: '1s'}} />
          </div>
        </div>
      </div>

      {/* Professional Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in-up opacity-0" style={{animationDelay: '1.6s', animationFillMode: 'forwards'}}>
        <button
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center text-gray-400 hover:text-white transition-all duration-300 group"
        >
          <span className="text-sm font-light mb-2 mono">Scroll to explore</span>
          <ArrowDown className="w-5 h-5 animate-bounce group-hover:scale-110 transition-transform duration-200" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
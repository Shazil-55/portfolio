import React, { useRef, useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Sparkles, Award, Users, Rocket } from 'lucide-react';
import { mockData } from '../data/mock';

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const statsData = [
    { number: '4+', label: 'Years Experience', icon: Award, gradient: 'from-blue-500 to-purple-600' },
    { number: '50+', label: 'Projects Delivered', icon: Rocket, gradient: 'from-green-500 to-teal-600' },
    { number: '10+', label: 'Technologies', icon: Sparkles, gradient: 'from-pink-500 to-red-600' },
    { number: '4', label: 'Companies', icon: Users, gradient: 'from-yellow-500 to-orange-600' }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-br from-pink-500/10 to-red-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div className={`space-y-10 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
                <h2 className="heading-lg gradient-text">
                  About Me
                </h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 glass p-6 rounded-2xl">
                {mockData.about.description}
              </p>
            </div>

            {/* Enhanced Highlights */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6 mono">Key Highlights</h3>
              {mockData.about.highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 group hover:scale-105 transition-all duration-300"
                  style={{animationDelay: `${0.2 + index * 0.1}s`}}
                >
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 mt-2 group-hover:animate-pulse" />
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-300 text-lg">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            {/* Enhanced Education Card */}
            <div className="modern-card p-8 hover:scale-105 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-xl text-white">{mockData.education.degree}</h3>
                  <p className="text-gray-300 text-lg">{mockData.education.school}</p>
                  <p className="text-sm text-gray-400 mono">
                    {mockData.education.duration} • {mockData.education.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-8">
                {statsData.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div
                      key={index}
                      className="modern-card p-8 text-center group hover:scale-110 transition-all duration-500 relative overflow-hidden"
                      style={{animationDelay: `${index * 0.2}s`}}
                    >
                      {/* Background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                      
                      <div className="relative z-10">
                        <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center group-hover:animate-pulse`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div className="heading-md mb-3 gradient-text">{stat.number}</div>
                        <div className="text-gray-400 text-sm font-medium group-hover:text-gray-300 transition-colors">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-2xl animate-float" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-teal-500/20 blur-2xl animate-float" style={{animationDelay: '3s'}} />
            </div>
          </div>
        </div>

        {/* Additional animated elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60" />
        <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse opacity-80" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse opacity-70" />
      </div>
    </section>
  );
};

export default About;
import React, { useRef, useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, MapPin, Briefcase, Zap } from 'lucide-react';
import { mockData } from '../data/mock';

const Experience = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-br from-pink-500/5 to-red-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-blue-400 animate-pulse" />
            <h2 className="heading-lg gradient-text">
              Career Journey
            </h2>
            <Zap className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            My professional evolution across innovative companies and challenging roles
          </p>
        </div>

        <div className="relative">
          {/* Central timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-30" />

          <div className="space-y-16">
            {mockData.experience.map((exp, index) => (
              <div 
                key={exp.id}
                className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{animationDelay: `${index * 0.3}s`}}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${
                    index === 0 ? 'from-green-400 to-blue-500 animate-pulse' :
                    index === 1 ? 'from-blue-400 to-purple-500' :
                    index === 2 ? 'from-purple-400 to-pink-500' :
                    'from-pink-400 to-red-500'
                  } border-4 border-black z-10 relative`}>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent to-white/20 animate-spin" style={{animationDuration: '3s'}} />
                  </div>
                </div>

                {/* Experience card */}
                <div className={`modern-card p-8 hover:scale-105 transition-all duration-700 ${
                  index % 2 === 0 ? 'ml-0 lg:ml-12' : 'mr-0 lg:mr-12 lg:ml-auto'
                } max-w-2xl group relative overflow-hidden`}>
                  
                  {/* Background gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    index === 0 ? 'from-green-500/5 to-blue-500/5' :
                    index === 1 ? 'from-blue-500/5 to-purple-500/5' :
                    index === 2 ? 'from-purple-500/5 to-pink-500/5' :
                    'from-pink-500/5 to-red-500/5'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-white group-hover:gradient-text transition-all duration-300">
                          {exp.position}
                        </h3>
                        <p className="text-xl text-gray-300 mb-4 font-semibold">{exp.company}</p>
                        <p className="text-gray-400 leading-relaxed text-lg">
                          {exp.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 text-gray-400">
                      <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm font-medium">{exp.location}</span>
                      </div>
                      
                      {/* Current role indicator */}
                      {index === 0 && (
                        <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 font-semibold animate-pulse">
                          Current Role
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Hover effect elements */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${
                      index === 0 ? 'from-green-400 to-blue-500' :
                      index === 1 ? 'from-blue-400 to-purple-500' :
                      index === 2 ? 'from-purple-400 to-pink-500' :
                      'from-pink-400 to-red-500'
                    } flex items-center justify-center animate-pulse`}>
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative floating elements */}
          <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-float" />
          <div className="absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-br from-pink-500/20 to-red-500/20 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}} />
          <div className="absolute top-1/2 right-20 w-12 h-12 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-xl animate-float" style={{animationDelay: '4s'}} />
        </div>
      </div>
    </section>
  );
};

export default Experience;
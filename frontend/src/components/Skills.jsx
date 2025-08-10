import React, { useRef, useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Database, Cloud, Brain, Settings, Users, Sparkles, Zap } from 'lucide-react';
import { mockData } from '../data/mock';

const Skills = () => {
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

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      skills: mockData.skills.frontend,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10'
    },
    {
      title: 'Backend Engineering',
      icon: Settings,
      skills: mockData.skills.backend,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10'
    },
    {
      title: 'Database Systems',
      icon: Database,
      skills: mockData.skills.databases,
      gradient: 'from-purple-500 to-violet-500',
      bgGradient: 'from-purple-500/10 to-violet-500/10'
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      skills: mockData.skills.cloud,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10'
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: mockData.skills.ai,
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-500/10 to-rose-500/10'
    },
    {
      title: 'Tools & Leadership',
      icon: Users,
      skills: [...mockData.skills.tools, ...mockData.skills.other],
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/10 to-purple-500/10'
    }
  ];

  const statsData = [
    { number: '15+', label: 'Frontend Tech', gradient: 'from-blue-500 to-cyan-500' },
    { number: '10+', label: 'Backend Frameworks', gradient: 'from-green-500 to-emerald-500' },
    { number: '8+', label: 'Database Systems', gradient: 'from-purple-500 to-violet-500' },
    { number: '5+', label: 'Cloud Platforms', gradient: 'from-orange-500 to-red-500' }
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-br from-pink-500/5 to-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Zap className="w-8 h-8 text-yellow-400 animate-pulse" />
            <h2 className="heading-lg gradient-text">
              Skills & Technologies
            </h2>
            <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            Cutting-edge technologies and frameworks I leverage to build exceptional digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.title}
                className={`modern-card p-8 hover:scale-105 transition-all duration-700 relative overflow-hidden group ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{animationDelay: `${index * 0.15}s`}}
              >
                {/* Background gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 bg-gradient-to-br ${category.gradient} rounded-2xl shadow-lg group-hover:animate-pulse`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:gradient-text transition-all duration-300">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary"
                        className="bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-110 hover:text-white transition-all duration-300 cursor-default border border-white/20 hover:border-white/40"
                        style={{
                          animationDelay: `${skillIndex * 0.1}s`,
                          animationFillMode: 'forwards'
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Decorative corner element */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${category.gradient} animate-pulse`} />
                </div>

                {/* Floating particles */}
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-white/40 rounded-full animate-pulse opacity-60" />
                <div className="absolute top-1/2 right-8 w-0.5 h-0.5 bg-white/60 rounded-full animate-pulse opacity-80" />
              </div>
            );
          })}
        </div>

        {/* Enhanced Stats Section */}
        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{animationDelay: '1s'}}>
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-center mb-10 gradient-text">Technical Proficiency</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {statsData.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center group hover:scale-110 transition-all duration-300"
                  style={{animationDelay: `${1.2 + index * 0.1}s`}}
                >
                  <div className={`heading-md mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:animate-pulse`}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mono font-medium">
                    {stat.label}
                  </div>
                  <div className={`w-16 h-1 mx-auto mt-2 bg-gradient-to-r ${stat.gradient} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative floating elements */}
        <div className="absolute top-1/4 left-20 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-1/3 right-20 w-16 h-16 bg-gradient-to-br from-pink-500/10 to-red-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}} />
        <div className="absolute top-1/2 left-10 w-12 h-12 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '4s'}} />

        {/* Additional particle effects */}
        <div className="absolute top-10 right-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60" />
        <div className="absolute bottom-10 left-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse opacity-80" />
        <div className="absolute top-2/3 right-10 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse opacity-70" />
      </div>
    </section>
  );
};

export default Skills;
import React, { useRef, useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Star, Rocket, Zap, Code, Sparkles } from 'lucide-react';
import { mockData } from '../data/mock';

const Projects = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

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

  const filters = [
    { key: 'all', label: 'All Projects', icon: Sparkles },
    { key: 'featured', label: 'Featured', icon: Star },
    { key: 'ai', label: 'AI Powered', icon: Zap },
    { key: 'mern', label: 'MERN Stack', icon: Code },
    { key: 'web3', label: 'Web3', icon: Rocket }
  ];

  const filteredProjects = mockData.projects.filter(project => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'featured') return project.featured;
    if (selectedFilter === 'ai') return project.technologies.some(tech => 
      tech.toLowerCase().includes('ai') || tech.toLowerCase().includes('rag') || tech.toLowerCase().includes('tts')
    );
    if (selectedFilter === 'mern') return project.technologies.some(tech => 
      tech.toLowerCase().includes('mern') || tech.toLowerCase().includes('node') || tech.toLowerCase().includes('react')
    );
    if (selectedFilter === 'web3') return project.technologies.some(tech => 
      tech.toLowerCase().includes('web3') || tech.toLowerCase().includes('blockchain')
    );
    return true;
  });

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-500/5 to-teal-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Rocket className="w-8 h-8 text-purple-400 animate-pulse" />
            <h2 className="heading-lg gradient-text">
              Featured Projects
            </h2>
            <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 glass p-6 rounded-2xl">
            Showcasing innovative solutions across different industries and cutting-edge technologies
          </p>

          {/* Enhanced Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => {
              const IconComponent = filter.icon;
              return (
                <Button
                  key={filter.key}
                  variant={selectedFilter === filter.key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.key)}
                  className={`transition-all duration-300 hover:scale-105 ${
                    selectedFilter === filter.key 
                      ? 'btn-gradient text-white shadow-lg' 
                      : 'glass text-gray-300 border-white/20 hover:border-purple-400/50 hover:text-white'
                  } px-4 py-2 rounded-full font-semibold`}
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {filter.label}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className={`modern-card group overflow-hidden hover:scale-105 transition-all duration-700 relative ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {/* Enhanced Project Image with gradient overlay */}
              <div className="h-56 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl font-light text-white/20 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    {project.name.charAt(0)}
                  </div>
                </div>
                
                {/* Floating particles effect */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-60" />
                <div className="absolute top-8 right-6 w-1 h-1 bg-purple-400 rounded-full animate-pulse opacity-80" />
                <div className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse opacity-70" />

                {project.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 font-bold animate-pulse">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-8 relative">
                {/* Company Badge */}
                <Badge variant="outline" className="mb-4 text-xs bg-white/10 text-gray-300 border-white/20 hover:border-blue-400/50 transition-colors">
                  {project.company}
                </Badge>

                {/* Project Name */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:gradient-text transition-all duration-300">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="text-xs bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-105 transition-all duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs bg-white/10 text-gray-300">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Enhanced Action Button */}
                <Button
                  variant="ghost" 
                  className="w-full justify-between group/btn hover:bg-white/10 transition-all duration-300 text-gray-300 hover:text-white border border-white/20 hover:border-purple-400/50 rounded-xl"
                  onClick={() => {
                    console.log(`Viewing project: ${project.name}`);
                  }}
                >
                  <span className="flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    View Details
                  </span>
                  <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 group-hover/btn:rotate-12 transition-transform" />
                </Button>

                {/* Decorative corner element */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                    project.featured ? 'from-yellow-400 to-orange-500' : 'from-blue-400 to-purple-500'
                  } animate-pulse`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="glass p-8 rounded-2xl max-w-md mx-auto">
              <Sparkles className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No projects found for this filter.</p>
            </div>
          </div>
        )}

        {/* Decorative floating elements */}
        <div className="absolute top-1/4 left-10 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-20 h-20 bg-gradient-to-br from-pink-500/10 to-red-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}} />
      </div>
    </section>
  );
};

export default Projects;
import React from 'react';
import { Button } from './ui/button';
import { Github, Linkedin, Mail, Heart, Code, Sparkles, ArrowUp, MapPin, Phone } from 'lucide-react';
import { mockData } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <footer className="bg-gradient-to-t from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-pink-500/5 to-red-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Enhanced Brand Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold tracking-tight gradient-text mono mb-4">
                &lt;Shazil/&gt;
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg glass p-4 rounded-xl">
                Full Stack Engineer crafting innovative digital experiences with cutting-edge AI integration and modern technologies.
              </p>
            </div>
            
            <div className="flex gap-4">
              <Button
                size="lg"
                onClick={() => window.open(mockData.personal.github, '_blank')}
                className="glass hover-glow hover:scale-110 transition-all duration-300 p-4 text-gray-300 hover:text-white border-white/20 hover:border-purple-400/50 group rounded-2xl"
              >
                <Github className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button
                size="lg"
                onClick={() => window.open(mockData.personal.linkedin, '_blank')}
                className="glass hover-glow hover:scale-110 transition-all duration-300 p-4 text-gray-300 hover:text-white border-white/20 hover:border-blue-400/50 group rounded-2xl"
              >
                <Linkedin className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button
                size="lg"
                onClick={() => window.open(`mailto:${mockData.personal.email}`, '_blank')}
                className="glass hover-glow hover:scale-110 transition-all duration-300 p-4 text-gray-300 hover:text-white border-white/20 hover:border-green-400/50 group rounded-2xl"
              >
                <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Enhanced Quick Links */}
          <div className="space-y-8">
            <h4 className="text-2xl font-bold gradient-text">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-gray-300 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-2 p-3 rounded-xl hover:glass group"
                >
                  <span className="flex items-center gap-2">
                    <Code className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                    {link.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Contact Info */}
          <div className="space-y-8">
            <h4 className="text-2xl font-bold gradient-text">Let's Connect</h4>
            <div className="glass p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-sm">{mockData.personal.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-green-400" />
                <span className="text-sm">{mockData.personal.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="text-sm">{mockData.personal.location}</span>
              </div>
            </div>
            
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full btn-gradient hover-glow hover:scale-105 transition-all duration-300 py-3 font-bold rounded-xl group"
            >
              <Sparkles className="w-5 h-5 mr-2 group-hover:animate-spin" />
              Start a Project
            </Button>
          </div>
        </div>

        {/* Enhanced Divider */}
        <div className="border-t border-white/10 mt-16 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <span>© {currentYear} Shazil Nisar. Crafted with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>and lots of</span>
              <Code className="w-4 h-4 text-blue-400" />
              <span>• Built with React & passion</span>
            </div>
            
            <button
              onClick={scrollToTop}
              className="glass hover-glow hover:scale-110 transition-all duration-300 p-4 text-gray-300 hover:text-white border-white/20 hover:border-blue-400/50 group rounded-2xl"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Back to top</span>
                <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-10 left-1/4 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-10 right-1/4 w-12 h-12 bg-gradient-to-br from-pink-500/10 to-red-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}} />
      </div>
    </footer>
  );
};

export default Footer;
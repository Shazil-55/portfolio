import React, { useRef, useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Sparkles, MessageCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { mockData } from '../data/mock';

const Contact = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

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

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Message Sent! 🚀",
      description: "Thank you for your message. I'll get back to you soon!",
    });

    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: mockData.personal.email,
      href: `mailto:${mockData.personal.email}`,
      description: 'Drop me a line',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: mockData.personal.phone,
      href: `tel:${mockData.personal.phone}`,
      description: 'Let\'s talk',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: mockData.personal.location,
      href: '#',
      description: 'Based in',
      gradient: 'from-purple-500 to-violet-500',
      bgGradient: 'from-purple-500/10 to-violet-500/10'
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-32 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-500/5 to-red-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <MessageCircle className="w-8 h-8 text-blue-400 animate-pulse" />
            <h2 className="heading-lg gradient-text">
              Let's Build Something Amazing
            </h2>
            <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            Ready to turn your ideas into reality? Let's connect and discuss how we can work together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-3xl font-bold mb-6 gradient-text">Get in Touch</h3>
              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                Whether you have a groundbreaking project idea, want to collaborate on something innovative, 
                or just want to say hello, I'd love to hear from you. Let's create something extraordinary together!
              </p>
            </div>

            {/* Enhanced Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <div
                    key={method.label}
                    className="modern-card p-6 hover:scale-105 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                    style={{animationDelay: `${index * 0.15}s`}}
                    onClick={() => method.href !== '#' && window.open(method.href, '_blank')}
                  >
                    {/* Background gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${method.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="flex items-center gap-6 relative z-10">
                      <div className={`p-4 bg-gradient-to-br ${method.gradient} rounded-2xl shadow-lg group-hover:animate-pulse`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-xl text-white group-hover:gradient-text transition-all duration-300">
                          {method.label}
                        </div>
                        <div className="text-sm text-gray-400 mb-1 group-hover:text-gray-300 transition-colors">
                          {method.description}
                        </div>
                        <div className="text-gray-300 font-medium group-hover:text-white transition-colors">
                          {method.value}
                        </div>
                      </div>
                    </div>

                    {/* Decorative corner */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${method.gradient} animate-pulse`} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Enhanced Social Links */}
            <div className="flex gap-4">
              <Button
                size="lg"
                onClick={() => window.open(mockData.personal.github, '_blank')}
                className="glass hover-glow hover:scale-110 transition-all duration-300 px-6 py-3 text-white border-white/20 hover:border-purple-400/50 group rounded-full"
              >
                <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                GitHub
              </Button>
              <Button
                size="lg"
                onClick={() => window.open(mockData.personal.linkedin, '_blank')}
                className="glass hover-glow hover:scale-110 transition-all duration-300 px-6 py-3 text-white border-white/20 hover:border-blue-400/50 group rounded-full"
              >
                <Linkedin className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                LinkedIn
              </Button>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="modern-card p-10 relative overflow-hidden">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 gradient-text text-center">Send Me a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="group">
                    <label className="text-sm font-semibold mb-3 block text-gray-300 group-focus-within:text-white transition-colors">
                      Name *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your awesome name"
                      className="glass bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400/50 focus:bg-white/10 transition-all duration-300 hover:bg-white/10 text-lg p-4 rounded-xl"
                    />
                  </div>

                  <div className="group">
                    <label className="text-sm font-semibold mb-3 block text-gray-300 group-focus-within:text-white transition-colors">
                      Email *
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@awesome.com"
                      className="glass bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400/50 focus:bg-white/10 transition-all duration-300 hover:bg-white/10 text-lg p-4 rounded-xl"
                    />
                  </div>

                  <div className="group">
                    <label className="text-sm font-semibold mb-3 block text-gray-300 group-focus-within:text-white transition-colors">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your incredible project idea, collaboration opportunity, or just say hi! 🚀"
                      rows="6"
                      className="glass bg-white/5 border-white/20 text-white placeholder-gray-500 focus:border-blue-400/50 focus:bg-white/10 transition-all duration-300 hover:bg-white/10 resize-none text-lg p-4 rounded-xl"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full btn-gradient hover-glow hover:scale-105 transition-all duration-300 py-4 text-lg font-bold rounded-xl group"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Send Message
                    <Sparkles className="w-5 h-5 ml-2 group-hover:animate-spin" />
                  </Button>
                </form>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse" />
              <div className="absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-br from-pink-400 to-red-500 rounded-full opacity-20 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Decorative floating elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-1/3 right-10 w-16 h-16 bg-gradient-to-br from-pink-500/10 to-red-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}} />
      </div>
    </section>
  );
};

export default Contact;
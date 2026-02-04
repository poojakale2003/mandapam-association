'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Calendar, 
  Building2, 
  Star, 
  ArrowRight, 
  CheckCircle,
  Globe,
  Smartphone,
  Download,
  Shield,
  TrendingUp,
  Menu,
  X,
  Briefcase,
  Sparkles,
  Zap,
  Award,
  PlayCircle
} from 'lucide-react';
import MandapamLogo from './MandapamLogo';

const LandingPage = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Users,
      title: "Member Management",
      description: "Comprehensive member profiles with advanced search and filtering capabilities.",
      color: "blue",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Calendar,
      title: "Event Management",
      description: "Plan, organize, and track events with automated reminders and RSVP management.",
      color: "emerald",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Building2,
      title: "Association Management",
      description: "Manage multiple associations from a single, unified dashboard interface.",
      color: "purple",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Briefcase,
      title: "Board of Directors",
      description: "Track BOD members with roles, responsibilities, and contact information.",
      color: "orange",
      gradient: "from-orange-500 to-rose-500"
    }
  ];

  const stats = [
    { number: "5K+", label: "Active Members", icon: Users },
    { number: "100+", label: "Associations", icon: Building2 },
    { number: "100+", label: "Events", icon: Calendar },
    { number: "99%", label: "Satisfaction", icon: Star }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with encrypted data storage."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance ensuring instant access."
    },
    {
      icon: Globe,
      title: "Cloud-Based",
      description: "Access from anywhere, on any device."
    },
    {
      icon: TrendingUp,
      title: "Scalable",
      description: "Grows with your organization seamlessly."
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleLoginClick = () => {
    router.push('/login');
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      {/* Unique Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Geometric shapes */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/3 to-purple-500/3 rounded-full blur-3xl"></div>
        
        {/* Diagonal lines */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, #000 2px, #000 4px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Unique Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <MandapamLogo size="medium" showText={false} />
            <div className="hidden md:flex items-center gap-2">
              <a href="#" onClick={handleHomeClick} className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">
                Home
              </a>
              <a href="#about" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">
                About Us
              </a>
              <a href="#events" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">
                Events
              </a>
            </div>
            <button
              onClick={handleLoginClick}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Login
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-xl">
            <div className="px-6 py-4 space-y-2">
              <a href="#" onClick={handleHomeClick} className="block px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">Home</a>
              <a href="#about" className="block px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">About Us</a>
              <a href="#events" className="block px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium">Events</a>
            </div>
          </div>
        )}
      </nav>

      {/* Unique Hero Section with Diagonal Layout */}
      <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 lg:px-8 overflow-hidden">
        {/* Hero Background - CSS Generated */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50/30 to-pink-50/20"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-blue-300/15 to-purple-300/15 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-20 right-20 w-64 h-64 border-2 border-blue-200/30 rounded-full"></div>
        <div className="absolute bottom-32 left-32 w-48 h-48 border-2 border-purple-200/30 rounded-full"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-br from-blue-300/20 to-purple-300/20 rounded-lg rotate-45"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, transparent 50%, rgba(255, 255, 255, 0.5) 100%)'
        }}></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full text-sm font-medium text-gray-700 border border-blue-100/50">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Next-Generation Platform</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                Transform Your
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Association
                </span>
                <span className="block mt-2 text-gray-900">Management</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                A revolutionary platform that combines powerful features with intuitive design to streamline your association operations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleLoginClick}
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 overflow-hidden shadow-xl"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="group px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-medium transition-all duration-300 hover:border-blue-600 hover:text-blue-600 flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </div>
            </div>

            {/* Right Column - Unique Visual with Diagonal Elements */}
            <div className="relative">
              {/* Main card with diagonal cut */}
              <div className="relative">
                <div className="relative bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl p-8 border border-gray-200/50 backdrop-blur-sm transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                  {/* Inner content */}
                  <div className="bg-white rounded-2xl p-8 shadow-xl">
                    <div className="space-y-4">
                      {/* Stats grid */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200/50">
                          <div className="text-2xl font-bold text-gray-900">5K+</div>
                          <div className="text-sm text-gray-600">Members</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200/50">
                          <div className="text-2xl font-bold text-gray-900">100+</div>
                          <div className="text-sm text-gray-600">Associations</div>
                        </div>
                      </div>
                      {/* Feature preview */}
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">Member Dashboard</div>
                            <div className="text-sm text-gray-600">Real-time insights</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-200 transform rotate-12 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">99%</div>
                      <div className="text-xs text-gray-600">Satisfaction</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-200 transform rotate-[-12deg] hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">Fast</div>
                      <div className="text-xs text-gray-600">Performance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Features Section with Asymmetric Layout */}
      <section id="events" className="relative py-24 px-6 lg:px-8 bg-gradient-to-b from-white via-gray-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
              <Star className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">Powerful Features</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Everything You Need
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                And More
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={`group relative ${isEven ? 'lg:translate-y-8' : ''}`}
                >
                  <div className="relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-transparent transition-all duration-300 hover:shadow-2xl overflow-hidden">
                    {/* Diagonal gradient accent */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-bl-full`}></div>
                    
                    <div className="relative z-10">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unique Stats Section with Diagonal Background */}
      <section className="relative py-24 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 transform skew-y-[-2deg] origin-top"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 transform skew-y-[2deg] origin-bottom"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join the growing community of successful associations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div 
                  key={index} 
                  className="text-center group transform hover:scale-110 transition-transform duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 group-hover:bg-white/30 transition-colors border border-white/20">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-5xl md:text-6xl font-extrabold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-blue-100 text-base font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unique Benefits Section with Staggered Cards */}
      <section id="about" className="relative py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Why Choose
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MANDAPAM?
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              const rotations = [0, 2, -2, 1];
              
              return (
                <div
                  key={index}
                  className={`group relative transform hover:scale-105 transition-all duration-300`}
                  style={{ transform: `rotate(${rotations[index]}deg)` }}
                >
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unique CTA Section with Curved Design */}
      <section className="relative py-24 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
        <div className="absolute top-0 left-0 right-0 h-24 bg-white rounded-b-full"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-white rounded-t-full"></div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 md:p-16 border border-white/20 shadow-2xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 border border-white/20">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Join thousands of associations already using MANDAPAM
            </p>
            <button
              onClick={handleLoginClick}
              className="group px-10 py-4 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2 mx-auto"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Unique Mobile App Section */}
      <section id="mobile" className="relative py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Take It With
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                You
              </span>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Play Store */}
            <a
              href="https://play.google.com/store/apps/details?id=com.mandapam.expo"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full md:w-auto transform hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 flex items-center space-x-4 min-w-[280px] border border-gray-800">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
                    <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z" fill="#EA4335"/>
                    <path d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z" fill="#FBBC04"/>
                    <path d="M16.81 8.88L14.54 11.15L6.05 2.66L16.81 8.88Z" fill="#34A853"/>
                    <path d="M20.16 10.81C20.5 11.08 20.5 11.57 20.16 11.84L16.81 15.12L14.54 12.85L16.81 10.58L20.16 10.81Z" fill="#4285F4"/>
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">GET IT ON</div>
                  <div className="text-2xl font-bold">Google Play</div>
                </div>
              </div>
            </a>

            {/* App Store */}
            <a
              href="https://apps.apple.com/app/mandapam/id123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full md:w-auto transform hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 flex items-center space-x-4 min-w-[280px] border border-gray-800">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" fill="#000000"/>
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Download on the</div>
                  <div className="text-2xl font-bold">App Store</div>
                </div>
              </div>
            </a>
          </div>

          <div className="text-center mt-10">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full text-sm font-medium border border-blue-100/50">
              <Download className="w-4 h-4" />
              Mobile App Coming Soon
            </div>
          </div>
        </div>
      </section>

      {/* Unique Footer */}
      <footer className="relative py-12 px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <MandapamLogo size="medium" showText={false} />
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 MANDAPAM Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

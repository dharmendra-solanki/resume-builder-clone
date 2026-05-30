import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  SparklesIcon, 
  DocumentTextIcon, 
  ChartBarIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  BoltIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  ClockIcon,
  StarIcon,
  CpuChipIcon,
  CommandLineIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  GlobeAltIcon,
  TrophyIcon,
  RocketLaunchIcon,
  HeartIcon,
  LightBulbIcon,
  PaintBrushIcon,
  DevicePhoneMobileIcon,
  CloudArrowUpIcon,
  BeakerIcon,
  FireIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const features = [
    {
      icon: <CpuChipIcon className="h-8 w-8 text-white" />,
      title: "AI-Powered Enhancement",
      description: "Advanced AI analyzes your resume and suggests powerful improvements",
      stats: "85% better response rate",
      gradient: "from-violet-500 to-fuchsia-500",
      glow: "group-hover:shadow-violet-500/50",
      emoji: "🤖",
      bgPattern: "radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)"
    },
    {
      icon: <ChartBarIcon className="h-8 w-8 text-white" />,
      title: "ATS Optimization",
      description: "Smart keyword optimization to pass applicant tracking systems",
      stats: "3x more interviews",
      gradient: "from-emerald-500 to-teal-500",
      glow: "group-hover:shadow-emerald-500/50",
      emoji: "📊",
      bgPattern: "radial-gradient(circle at 70% 30%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)"
    },
    {
      icon: <CommandLineIcon className="h-8 w-8 text-white" />,
      title: "Smart Templates",
      description: "50+ ATS-friendly, professionally designed templates",
      stats: "50+ templates",
      gradient: "from-blue-500 to-cyan-500",
      glow: "group-hover:shadow-blue-500/50",
      emoji: "🎨",
      bgPattern: "radial-gradient(circle at 40% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)"
    },
    {
      icon: <BoltIcon className="h-8 w-8 text-white" />,
      title: "Instant Generation",
      description: "Create a complete resume in minutes with smart builder",
      stats: "Under 5 minutes",
      gradient: "from-amber-500 to-orange-500",
      glow: "group-hover:shadow-amber-500/50",
      emoji: "⚡",
      bgPattern: "radial-gradient(circle at 60% 60%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)"
    },
    {
      icon: <AcademicCapIcon className="h-8 w-8 text-white" />,
      title: "Grammar Perfection",
      description: "AI-powered grammar and spell checking for error-free content",
      stats: "99.9% accuracy",
      gradient: "from-rose-500 to-pink-500",
      glow: "group-hover:shadow-rose-500/50",
      emoji: "📚",
      bgPattern: "radial-gradient(circle at 20% 80%, rgba(244, 63, 94, 0.1) 0%, transparent 50%)"
    },
    {
      icon: <TrophyIcon className="h-8 w-8 text-white" />,
      title: "Expert Guidance",
      description: "Real-time suggestions from hiring experts",
      stats: "100+ expert tips",
      gradient: "from-indigo-500 to-purple-500",
      glow: "group-hover:shadow-indigo-500/50",
      emoji: "🏆",
      bgPattern: "radial-gradient(circle at 80% 40%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "Google",
      image: "https://images.unsplash.com/photo-1494790108777-286b9e5e5f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "Got 5 interview calls within a week! The AI suggestions helped me highlight my achievements perfectly.",
      rating: 5,
      gradient: "from-blue-500 to-cyan-500",
      color: "blue"
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "Microsoft",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "ATS optimization is a game-changer. My resume now passes through filters effortlessly.",
      rating: 5,
      gradient: "from-emerald-500 to-teal-500",
      color: "emerald"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director",
      company: "Spotify",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "The templates are gorgeous and professional. Best resume builder I've ever used!",
      rating: 5,
      gradient: "from-purple-500 to-pink-500",
      color: "purple"
    },
    {
      name: "David Kim",
      role: "Data Scientist",
      company: "Amazon",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      quote: "The AI suggestions helped me quantify my achievements. Got promoted within 3 months!",
      rating: 5,
      gradient: "from-amber-500 to-orange-500",
      color: "amber"
    }
  ];

  const stats = [
    { value: "50K+", label: "Resumes Created", icon: DocumentTextIcon, color: "from-blue-500 to-cyan-500" },
    { value: "95%", label: "Success Rate", icon: CheckBadgeIcon, color: "from-emerald-500 to-teal-500" },
    { value: "10min", label: "Average Time", icon: ClockIcon, color: "from-amber-500 to-orange-500" },
    { value: "4.9/5", label: "User Rating", icon: StarIcon, color: "from-purple-500 to-pink-500" }
  ];

  const partners = [
    { name: "Google", logo: "G", gradient: "from-blue-500 to-cyan-500", rotate: "rotate-3" },
    { name: "Microsoft", logo: "M", gradient: "from-blue-600 to-purple-600", rotate: "-rotate-2" },
    { name: "Amazon", logo: "A", gradient: "from-amber-500 to-orange-500", rotate: "rotate-6" },
    { name: "Meta", logo: "M", gradient: "from-blue-600 to-indigo-600", rotate: "-rotate-3" },
    { name: "Apple", logo: "A", gradient: "from-gray-600 to-gray-800", rotate: "rotate-2" },
    { name: "Netflix", logo: "N", gradient: "from-red-500 to-rose-500", rotate: "-rotate-4" }
  ];

  const steps = [
    {
      number: "01",
      title: "Choose Template",
      description: "Select from 50+ professional templates",
      icon: "🎨",
      gradient: "from-blue-500 to-cyan-500",
      transform: "hover:rotate-12 hover:scale-125"
    },
    {
      number: "02",
      title: "Add Details",
      description: "Fill in your experience and skills",
      icon: "📝",
      gradient: "from-purple-500 to-pink-500",
      transform: "hover:-rotate-12 hover:scale-125"
    },
    {
      number: "03",
      title: "AI Enhancement",
      description: "Let AI optimize your content",
      icon: "✨",
      gradient: "from-amber-500 to-orange-500",
      transform: "hover:rotate-45 hover:scale-125"
    },
    {
      number: "04",
      title: "Download & Apply",
      description: "Export as PDF and start applying",
      icon: "🚀",
      gradient: "from-emerald-500 to-teal-500",
      transform: "hover:-rotate-45 hover:scale-125"
    }
  ];

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      {/* Animated Background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.15) 0%, transparent 30%)`,
        }}
      />
      
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section - Neon Cyberpunk */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Neon Circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse blur-3xl" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600/20 to-amber-600/20 animate-pulse blur-3xl animation-delay-2000" />
        </div>

        <div className="relative container-custom text-center z-10">
          {/* Glitch Text */}
          <div className="inline-block mb-8 group cursor-pointer">
            <div className="relative">
              <span className="text-sm font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse">
                &lt;AI_POWERED /&gt;
              </span>
              <span className="absolute inset-0 text-sm font-mono text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-amber-400 animate-pulse blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                &lt;AI_POWERED /&gt;
              </span>
            </div>
          </div>

          <h1 className="text-7xl md:text-8xl lg:text-9xl font-black mb-6 leading-none">
            <span className="relative inline-block">
              <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 blur-2xl opacity-50 animate-pulse">
                DREAM
              </span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                DREAM
              </span>
            </span>{' '}
            <span className="relative inline-block">
              <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600 blur-2xl opacity-50 animate-pulse animation-delay-1000">
                CAREER
              </span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-amber-400">
                CAREER
              </span>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto font-light">
            Where AI meets creativity to build resumes that{' '}
            <span className="text-white font-bold relative group">
              actually work
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link
              to="/signup"
              className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-bold overflow-hidden transform hover:scale-110 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-600/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Building Free
                <RocketLaunchIcon className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
            
            <Link
              to="/templates"
              className="group relative px-10 py-5 rounded-2xl border-2 border-white/20 text-white text-lg font-bold overflow-hidden transform hover:scale-110 transition-all duration-300 hover:border-white/40 backdrop-blur-sm"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Templates
                <SparklesIcon className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              </span>
              <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>

          {/* 3D Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 perspective-1000">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="group relative transform-gpu hover:rotate-y-12 hover:scale-110 transition-all duration-500 cursor-pointer"
                  style={{
                    transform: `translateZ(${scrollY * 0.05}px)`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 group-hover:border-white/20 transition-all">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} p-3 mb-4 group-hover:rotate-12 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners Section - Tilted Cards */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        <div className="container-custom">
          <p className="text-center text-white/40 text-sm uppercase tracking-[0.2em] mb-12 font-mono">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 perspective-1000">
            {partners.map((partner, index) => (
              <div
                key={index}
                className={`group relative transform-gpu hover:rotate-y-180 transition-all duration-700 cursor-pointer ${partner.rotate}`}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className={`text-4xl font-black bg-gradient-to-r ${partner.gradient} bg-clip-text text-transparent hover:scale-150 transition-transform duration-300`}>
                  {partner.logo}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Holographic Cards */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
        
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/60 mb-6 backdrop-blur-sm">
              FEATURES_02
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              MIND-BLOWING{' '}
              <span className="relative">
                <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-50">
                  CAPABILITIES
                </span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  CAPABILITIES
                </span>
              </span>
            </h2>
            <p className="text-xl text-white/40 max-w-3xl mx-auto">
              Powered by next-gen AI technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-2000">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative transform-gpu hover:rotate-x-12 hover:rotate-y-12 transition-all duration-700 cursor-pointer"
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                style={{
                  transform: hoveredFeature === index ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                {/* Holographic Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Main Card */}
                <div className={`relative bg-gradient-to-br ${feature.gradient} p-[1px] rounded-3xl group-hover:shadow-2xl ${feature.glow} transition-all duration-500`}>
                  <div className="bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 h-full">
                    {/* Background Pattern */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: feature.bgPattern }}
                    />
                    
                    {/* Emoji Float */}
                    <div className="absolute -top-4 -right-4 text-4xl opacity-0 group-hover:opacity-100 group-hover:translate-y-[-10px] transition-all duration-500">
                      {feature.emoji}
                    </div>

                    {/* Icon Container */}
                    <div className="relative mb-6">
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                      <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl`}>
                        {feature.icon}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-white/60 mb-6 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Stats with Animation */}
                    <div className="relative overflow-hidden">
                      <div className={`inline-block px-5 py-2 rounded-full bg-gradient-to-r ${feature.gradient} text-white text-sm font-semibold group-hover:scale-110 transition-transform duration-300`}>
                        {feature.stats}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                    </div>

                    {/* Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-2xl -z-10 transition-opacity duration-500`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - 3D Timeline */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
        
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/60 mb-6 backdrop-blur-sm">
              PROCESS_04
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="relative">
                <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-50">
                  FUTURISTIC
                </span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  FUTURISTIC
                </span>
              </span>{' '}
              WORKFLOW
            </h2>
          </div>

          <div className="relative perspective-2000">
            {/* 3D Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent transform-gpu rotate-x-60" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="group relative transform-gpu hover:translate-z-24 transition-all duration-700 cursor-pointer"
                  style={{
                    transform: `rotateY(${index * 5}deg)`,
                  }}
                >
                  {/* Step Number */}
                  <div className="relative mb-8">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-2xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                    <div className={`relative w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-3xl font-black text-white shadow-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500`}>
                      {step.number}
                    </div>
                    
                    {/* Floating Icons */}
                    <div className="absolute -top-4 -right-4 text-4xl opacity-0 group-hover:opacity-100 group-hover:translate-y-[-10px] transition-all duration-500">
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 text-center group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all duration-300">
                    {step.title}
                  </h3>
                  
                  <p className="text-white/60 text-center">
                    {step.description}
                  </p>

                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-3xl -z-10 transition-opacity duration-500`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Floating Cards */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-600/20 via-transparent to-transparent" />
        
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-white/60 mb-6 backdrop-blur-sm">
              REVIEWS_05
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              <span className="relative">
                <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500 blur-xl opacity-50">
                  SUCCESS
                </span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">
                  SUCCESS
                </span>
              </span>{' '}
              STORIES
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-2000">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative transform-gpu hover:translate-z-24 hover:rotate-x-6 transition-all duration-700 cursor-pointer"
                style={{
                  animation: `float ${3 + index}s ease-in-out infinite`,
                  animationDelay: `${index * 0.5}s`,
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                
                <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 group-hover:border-white/20 transition-all">
                  {/* Quote Mark */}
                  <div className="absolute -top-2 -left-2 text-6xl text-white/10 group-hover:text-white/20 transition-colors">
                    "
                  </div>

                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIconSolid key={i} className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>

                  <p className="text-white/80 mb-6 line-clamp-4 group-hover:text-white transition-colors">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center">
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="relative w-12 h-12 rounded-full object-cover ring-2 ring-white/20 group-hover:ring-white/40 transition-all group-hover:scale-110"
                      />
                    </div>
                    <div className="ml-3">
                      <h4 className="font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-white/40">{testimonial.role}</p>
                      <p className={`text-xs font-bold bg-gradient-to-r ${testimonial.gradient} bg-clip-text text-transparent`}>
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Portal Effect */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        
        <div className="container-custom">
          <div className="relative group perspective-2000">
            {/* Portal Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/30 to-purple-600/30 animate-pulse blur-3xl" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600/30 to-amber-600/30 animate-pulse blur-3xl animation-delay-2000" />
            </div>

            <div className="relative bg-white/5 backdrop-blur-2xl rounded-3xl p-16 text-center border border-white/10 transform-gpu hover:rotate-x-6 hover:rotate-y-6 transition-all duration-700">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
                READY TO{' '}
                <span className="relative">
                  <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-400 blur-xl opacity-50">
                    LAUNCH
                  </span>
                  <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300">
                    LAUNCH
                  </span>
                </span>
              </h2>

              <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                Join 50,000+ professionals who've already transformed their careers
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
                <Link
                  to="/signup"
                  className="group relative px-12 py-6 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold overflow-hidden transform hover:scale-110 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-600/50"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Get Started For Free
                    <RocketLaunchIcon className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Link>

                <Link
                  to="/templates"
                  className="group relative px-12 py-6 rounded-2xl border-2 border-white/20 text-white text-xl font-bold overflow-hidden transform hover:scale-110 transition-all duration-500 hover:border-white/40"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Browse Templates
                    <SparklesIcon className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" />
                  </span>
                  <span className="absolute inset-0 bg-white/5 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                </Link>
              </div>

              {/* Floating Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 perspective-1000">
                {[
                  { text: "No credit card required", icon: CheckBadgeIcon, color: "from-blue-500 to-cyan-500" },
                  { text: "Free forever plan", icon: CheckBadgeIcon, color: "from-emerald-500 to-teal-500" },
                  { text: "30-day guarantee", icon: CheckBadgeIcon, color: "from-purple-500 to-pink-500" }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="group/badge relative transform-gpu hover:translate-z-12 transition-all duration-300"
                      style={{
                        animation: `float ${2 + index}s ease-in-out infinite`,
                      }}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-full blur-xl opacity-0 group-hover/badge:opacity-50 transition-opacity duration-500`} />
                      <div className="relative flex items-center gap-2 text-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 group-hover/badge:border-white/20 group-hover/badge:scale-110 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{item.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
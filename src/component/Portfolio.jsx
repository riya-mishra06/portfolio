import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, ArrowDown, Code2, Sparkles, Briefcase, Award, Zap, Rocket, Target, Coffee, Heart, Star } from 'lucide-react';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSkill, setActiveSkill] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ['home', 'about', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const skills = [
    { name: 'React', level: 90, icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
    { name: 'Redux Toolkit', level: 85, icon: '🔮', color: 'from-purple-400 to-pink-500' },
    { name: 'JavaScript', level: 88, icon: '⚡', color: 'from-yellow-400 to-orange-500' },
    { name: 'Tailwind CSS', level: 92, icon: '🎨', color: 'from-teal-400 to-cyan-500' },
    { name: 'HTML5 & CSS3', level: 95, icon: '🌐', color: 'from-orange-400 to-red-500' },
    { name: 'REST APIs', level: 80, icon: '🔌', color: 'from-green-400 to-emerald-500' },
    { name: 'Git & GitHub', level: 85, icon: '📦', color: 'from-gray-400 to-gray-600' },
    { name: 'Firebase', level: 75, icon: '🔥', color: 'from-yellow-500 to-orange-600' },
  ];

  const stats = [
    { label: 'Projects Completed', value: '15+', icon: Rocket },
    { label: 'Lines of Code', value: '50K+', icon: Code2 },
    { label: 'Coffee Consumed', value: '∞', icon: Coffee },
    { label: 'Problem Solving', value: '100%', icon: Target },
  ];

  const interests = [
    { icon: '💻', label: 'Clean Code', desc: 'Writing maintainable & scalable solutions' },
    { icon: '🎨', label: 'UI/UX Design', desc: 'Pixel-perfect implementations' },
    { icon: '🚀', label: 'Performance', desc: 'Optimized & lightning-fast apps' },
    { icon: '📚', label: 'Learning', desc: 'Always exploring new technologies' },
  ];

  return (
    <div className="bg-black text-white relative overflow-hidden">
      {/* Cursor Follow Effect */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none z-0 transition-all duration-300 blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Fixed Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            RM.
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`relative transition-colors ${
                  activeSection === item.toLowerCase() 
                    ? 'text-blue-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500" />
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/riya-mishra06" target="_blank" rel="noopener noreferrer" 
               className="hover:text-blue-400 transition-all hover:scale-110">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/riyamishra06/" target="_blank" rel="noopener noreferrer" 
               className="hover:text-blue-400 transition-all hover:scale-110">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </nav>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transition-all"
          style={{ width: `${(scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` }}
        />
      </div>

      {/* Hero Section - Enhanced */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-6 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-block px-6 py-2 border border-blue-400/50 rounded-full backdrop-blur-sm bg-blue-500/10 animate-pulse">
              <span className="text-sm tracking-widest text-blue-400 flex items-center gap-2">
                <Sparkles size={16} className="animate-spin" />
                FRONTEND DEVELOPER
                <Sparkles size={16} className="animate-spin" />
              </span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black leading-none">
              <span className="block animate-fade-in">RIYA</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                MISHRA
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Crafting <span className="text-blue-400 font-semibold">pixel-perfect</span>, 
              <span className="text-purple-400 font-semibold"> responsive</span> web experiences with 
              <span className="text-pink-400 font-semibold"> React</span>, Tailwind & modern JavaScript
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 pt-8">
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Zap size={20} />
                  GET IN TOUCH
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-all font-bold hover:scale-105 flex items-center gap-2"
              >
                <Rocket size={20} />
                VIEW PROJECTS
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto">
              {stats.map((stat, i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group">
                  <stat.icon className="mx-auto mb-2 text-blue-400 group-hover:scale-110 transition-transform" size={24} />
                  <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hover:text-blue-400 transition-colors"
        >
          <ArrowDown size={32} />
        </button>
      </section>

      {/* NEW ABOUT SECTION - Completely Redesigned */}
      <section id="about" className="min-h-screen py-32 px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-400/30 rounded-full mb-6">
              <span className="text-sm tracking-widest text-blue-400 uppercase">Get to know me</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black leading-tight">
              ABOUT
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                ME
              </span>
            </h2>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Left Column - Interactive Profile Card */}
            <div className="space-y-8">
              {/* Profile Card with 3D Effect */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all">
                  <div className="flex items-start gap-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-4xl font-black text-white shadow-2xl">
                      RM
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-black mb-2">Riya Mishra</h3>
                      <p className="text-blue-400 font-semibold mb-4">Frontend Developer</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/30">
                          React Specialist
                        </span>
                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm border border-purple-500/30">
                          UI Enthusiast
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-gray-300 leading-relaxed">
                      Passionate about building <span className="text-blue-400 font-semibold">beautiful</span> and 
                      <span className="text-purple-400 font-semibold"> performant</span> web applications. 
                      I transform ideas into <span className="text-pink-400 font-semibold">reality</span> through 
                      clean code and creative problem-solving.
                    </p>
                  </div>
                </div>
              </div>

              {/* What I Love Doing */}
              <div className="grid grid-cols-2 gap-4">
                {interests.map((interest, i) => (
                  <div 
                    key={i} 
                    className="p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl hover:border-blue-500/50 hover:bg-white/10 transition-all group cursor-pointer"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                      {interest.icon}
                    </div>
                    <h4 className="font-bold mb-1 text-lg">{interest.label}</h4>
                    <p className="text-sm text-gray-400">{interest.desc}</p>
                  </div>
                ))}
              </div>

              {/* Languages */}
              <div className="p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Award className="text-yellow-400" size={24} />
                  Languages I Speak
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['English', 'Hindi', 'Gujarati'].map((lang, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 bg-black/50 border border-yellow-500/30 rounded-lg font-semibold hover:bg-yellow-500/20 transition-all cursor-default"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Skills */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-black mb-8 flex items-center gap-3">
                  <Code2 className="text-blue-400" size={32} />
                  Technical Skills
                </h3>

                {/* Animated Skill Bars */}
                <div className="space-y-6">
                  {skills.map((skill, i) => (
                    <div 
                      key={i}
                      className="group cursor-pointer"
                      onMouseEnter={() => setActiveSkill(i)}
                      onMouseLeave={() => setActiveSkill(null)}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold flex items-center gap-2">
                          <span className="text-2xl">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className={`font-bold ${activeSkill === i ? 'text-blue-400 scale-110' : 'text-gray-400'} transition-all`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                        <div 
                          className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full relative`}
                          style={{ 
                            width: activeSkill === i ? `${skill.level}%` : '0%',
                            transitionDelay: `${i * 50}ms`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Skills Grid */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Tools & Technologies</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['React Router', 'Figma', 'WordPress', 'Postman', 'VS Code', 'npm'].map((tool, i) => (
                    <div 
                      key={i} 
                      className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-purple-500 hover:bg-purple-500/10 transition-all text-center font-semibold text-sm group cursor-pointer"
                    >
                      <div className="group-hover:scale-110 transition-transform">
                        {tool}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Education Timeline - Horizontal */}
          <div className="mt-20">
            <h3 className="text-4xl font-black text-center mb-12">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Education Journey
              </span>
            </h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -translate-y-1/2 hidden md:block" />
              
              <div className="grid md:grid-cols-2 gap-8 relative">
                {/* Master's Degree */}
                <div className="group relative">
                  <div className="absolute -top-8 left-1/2 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full -translate-x-1/2 hidden md:flex items-center justify-center text-2xl font-black border-4 border-black z-10 group-hover:scale-110 transition-transform">
                    🎓
                  </div>
                  <div className="p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl hover:border-blue-500 transition-all mt-8">
                    <div className="text-sm text-blue-400 font-semibold mb-2">2023 - 2025</div>
                    <h4 className="text-2xl font-black mb-2">Master of Computer Application</h4>
                    <p className="text-gray-400 mb-3">SNDT University, Mumbai</p>
                    <div className="flex items-center gap-2">
                      <Star className="text-yellow-400" size={16} />
                      <span className="text-lg font-bold">CGPA: 7.4</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">Advanced Programming</span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">Web Development</span>
                    </div>
                  </div>
                </div>

                {/* Bachelor's Degree */}
                <div className="group relative">
                  <div className="absolute -top-8 left-1/2 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full -translate-x-1/2 hidden md:flex items-center justify-center text-2xl font-black border-4 border-black z-10 group-hover:scale-110 transition-transform">
                    📚
                  </div>
                  <div className="p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl hover:border-purple-500 transition-all mt-8">
                    <div className="text-sm text-purple-400 font-semibold mb-2">2019 - 2022</div>
                    <h4 className="text-2xl font-black mb-2">Bachelor of Computer Application</h4>
                    <p className="text-gray-400 mb-3">DUIAS, Dehradun</p>
                    <div className="flex items-center gap-2">
                      <Star className="text-yellow-400" size={16} />
                      <span className="text-lg font-bold">CGPA: 6.4</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">Computer Science</span>
                      <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-xs">Programming Fundamentals</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-20 grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-gradient-to-br from-blue-500/10 to-transparent border-l-4 border-blue-500 rounded-r-2xl hover:bg-blue-500/20 transition-all group">
              <Code2 className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
              <h4 className="text-2xl font-bold mb-3">Clean Code</h4>
              <p className="text-gray-400">
                Writing readable, maintainable, and scalable code with best practices and modern patterns.
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-purple-500/10 to-transparent border-l-4 border-purple-500 rounded-r-2xl hover:bg-purple-500/20 transition-all group">
              <Sparkles className="text-purple-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
              <h4 className="text-2xl font-bold mb-3">Performance First</h4>
              <p className="text-gray-400">
                Optimizing applications with lazy loading, code-splitting, and efficient state management.
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-pink-500/10 to-transparent border-l-4 border-pink-500 rounded-r-2xl hover:bg-pink-500/20 transition-all group">
              <Heart className="text-pink-400 mb-4 group-hover:scale-110 transition-transform" size={40} />
              <h4 className="text-2xl font-bold mb-3">User-Centric</h4>
              <p className="text-gray-400">
                Creating intuitive, accessible interfaces that provide exceptional user experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section - Enhanced */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-400/30 rounded-full mb-6">
              <span className="text-sm tracking-widest text-purple-400 uppercase">My Journey</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black">
              WORK <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">EXPERIENCE</span>
            </h2>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {/* Experience 1 */}
            <div className="relative p-8 bg-gradient-to-br from-black to-gray-900 border border-blue-500/50 hover:border-blue-500 transition-all group rounded-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all" />
              
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-black text-xl shadow-2xl rounded-lg">
                01
              </div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-black mb-2 group-hover:text-blue-400 transition-colors">
                      Frontend Developer Intern
                    </h3>
                    <p className="text-xl text-blue-400 font-semibold flex items-center gap-2">
                      <Briefcase size={20} />
                      Aminarup (Remote)
                    </p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg border border-blue-500/30 font-semibold">
                      Feb 2025 - July 2025
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-blue-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Built <span className="text-blue-400 font-semibold">responsive user interfaces</span> improving accessibility and consistency across platforms</span>
                  </li>
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-blue-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Fixed UI issues and <span className="text-blue-400 font-semibold">reduced front-end bugs by 40%</span> through QA collaboration</span>
                  </li>
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-blue-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Optimized frontend performance with <span className="text-blue-400 font-semibold">lazy loading and code splitting</span></span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {['React', 'Tailwind CSS', 'REST APIs'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm text-blue-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="relative p-8 bg-gradient-to-br from-black to-gray-900 border border-purple-500/50 hover:border-purple-500 transition-all group rounded-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all" />
              
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-2xl rounded-lg">
                02
              </div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-black mb-2 group-hover:text-purple-400 transition-colors">
                      Content & Web Intern
                    </h3>
                    <p className="text-xl text-purple-400 font-semibold flex items-center gap-2">
                      <Briefcase size={20} />
                      Flora Fountain
                    </p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30 font-semibold">
                      Jan - July 2025
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-purple-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Designed UI layouts in <span className="text-purple-400 font-semibold">Figma</span> and converted to dynamic features</span>
                  </li>
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-purple-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Developed responsive <span className="text-purple-400 font-semibold">WordPress pages</span> with SEO optimization</span>
                  </li>
                  <li className="flex items-start gap-3 group/item hover:text-white transition-colors">
                    <span className="text-purple-400 mt-1 font-bold group-hover/item:scale-125 transition-transform">→</span>
                    <span>Improved website ranking and <span className="text-purple-400 font-semibold">user engagement by 35%</span></span>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {['WordPress', 'Figma', 'SEO', 'UI/UX'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-sm text-purple-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Enhanced */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-pink-500/10 border border-pink-400/30 rounded-full mb-6">
              <span className="text-sm tracking-widest text-pink-400 uppercase">Portfolio</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black">
              FEATURED <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">PROJECTS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 - NetflixGPT */}
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all" />
              <div className="relative p-8 bg-black/90 border border-white/10 group-hover:border-blue-500 transition-all h-full backdrop-blur-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-6xl font-black text-white/10 group-hover:text-blue-500/20 transition-colors">01</div>
                  <div className="text-5xl group-hover:scale-110 transition-transform">⚡</div>
                </div>
                
                <h3 className="text-3xl font-black mb-4 group-hover:text-blue-400 transition-colors">NetflixGPT</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  AI-powered movie recommendation app using <span className="text-blue-400 font-semibold">Gemini 2.5 Flash</span>. 
                  Features Firebase auth, multi-language support, and optimized performance with lazy loading.
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Redux', 'Gemini AI', 'Firebase', 'Tailwind'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 text-sm text-blue-300 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a href="https://github.com/riya-mishra06" target="_blank" rel="noopener noreferrer" 
                     className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group/link">
                    <Github size={20} className="group-hover/link:scale-110 transition-transform" /> 
                    <span className="font-semibold">Code</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group/link">
                    <ExternalLink size={20} className="group-hover/link:scale-110 transition-transform" /> 
                    <span className="font-semibold">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 - Food Villa */}
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-orange-500/20 group-hover:from-pink-500/30 group-hover:to-orange-500/30 transition-all" />
              <div className="relative p-8 bg-black/90 border border-white/10 group-hover:border-pink-500 transition-all h-full backdrop-blur-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-6xl font-black text-white/10 group-hover:text-pink-500/20 transition-colors">02</div>
                  <div className="text-5xl group-hover:scale-110 transition-transform">🍕</div>
                </div>
                
                <h3 className="text-3xl font-black mb-4 group-hover:text-pink-400 transition-colors">Food Villa</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Swiggy-inspired food ordering platform with <span className="text-pink-400 font-semibold">live APIs</span>. 
                  Features Redux state management, lazy loading, shimmer UI, and mobile-first design.
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Redux Toolkit', 'Tailwind', 'REST API', 'Responsive'].map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-pink-500/20 border border-pink-500/30 text-sm text-pink-300 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a href="https://github.com/riya-mishra06" target="_blank" rel="noopener noreferrer" 
                     className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors group/link">
                    <Github size={20} className="group-hover/link:scale-110 transition-transform" /> 
                    <span className="font-semibold">Code</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors group/link">
                    <ExternalLink size={20} className="group-hover/link:scale-110 transition-transform" /> 
                    <span className="font-semibold">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* View More Projects CTA */}
          <div className="text-center mt-12">
            <a 
              href="https://github.com/riya-mishra06" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105"
            >
              <Github size={24} />
              View All Projects on GitHub
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section - Enhanced */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-6 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-400/30 rounded-full mb-8">
            <span className="text-sm tracking-widest text-green-400 uppercase">Let's Connect</span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black leading-tight mb-8">
            LET'S <span className="italic font-serif">Work</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              TOGETHER
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
            Let's create something <span className="text-blue-400 font-semibold">amazing</span> together!
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
            <a href="mailto:mriya0619@gmail.com" 
               className="p-8 bg-gradient-to-br from-black to-gray-900 border border-white/20 hover:border-blue-500 transition-all group rounded-2xl">
              <Mail size={48} className="mx-auto mb-4 group-hover:text-blue-400 transition-colors group-hover:scale-110" />
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Email Me</p>
              <p className="font-semibold text-lg">mriya0619@gmail.com</p>
            </a>

            <a href="tel:9979720864" 
               className="p-8 bg-gradient-to-br from-black to-gray-900 border border-white/20 hover:border-purple-500 transition-all group rounded-2xl">
              <Phone size={48} className="mx-auto mb-4 group-hover:text-purple-400 transition-colors group-hover:scale-110" />
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Call Me</p>
              <p className="font-semibold text-lg">+91 9979720864</p>
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a href="https://github.com/riya-mishra06" target="_blank" rel="noopener noreferrer" 
               className="w-16 h-16 border-2 border-white rounded-xl flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/riyamishra06/" target="_blank" rel="noopener noreferrer" 
               className="w-16 h-16 border-2 border-white rounded-xl flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110">
              <Linkedin size={28} />
            </a>
            <a href="mailto:mriya0619@gmail.com" 
               className="w-16 h-16 border-2 border-white rounded-xl flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110">
              <Mail size={28} />
            </a>
          </div>

          {/* Quick Response Badge */}
          <div className="mt-12 inline-flex items-center gap-2 px-6 py-3 bg-green-500/20 border border-green-500/30 rounded-full">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 font-semibold">Available for new opportunities</span>
          </div>
        </div>
      </section>

      {/* Footer - Enhanced */}
      <footer className="py-12 text-center border-t border-white/10 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent" />
        <div className="relative z-10 space-y-4">
          <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            RM.
          </div>
          <p className="text-gray-400">
            © 2025 Riya Mishra • Frontend Developer • Crafted with <Heart className="inline text-red-500" size={16} /> using React & Tailwind CSS
          </p>
          <div className="flex justify-center gap-4 text-sm text-gray-500">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <span>•</span>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <span>•</span>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <span>•</span>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
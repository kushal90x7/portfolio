
import React, { useState, useEffect } from 'react';
import { PROJECTS, SKILLS, ACHIEVEMENTS, CERTIFICATIONS, ICONS } from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-display tracking-tight text-white group">
          KUSHAL<span className="text-sky-400">REDDY</span>
          <span className="block h-0.5 w-0 group-hover:w-full transition-all duration-300 bg-sky-400"></span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-slate-300 hover:text-sky-400 transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-lg shadow-sky-500/20 active:scale-95">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 glass transition-all duration-300 transform ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300 hover:text-sky-400 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Fix: Made children optional to resolve TypeScript error "Property 'children' is missing" at call sites (lines 150, 176, 259).
const SectionHeading = ({ children, subtitle }: { children?: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{children}</h2>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto">{subtitle}</p>}
    <div className="h-1 w-20 bg-sky-500 mx-auto mt-6 rounded-full"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-slate-300 selection:bg-sky-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]"></div>

        <div className="container mx-auto px-6 z-10">
          <div className="max-w-4xl animate-fade-in">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest text-sky-400 border border-sky-400/30 rounded-full uppercase">
              Engineering Intelligent Futures
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Kushal Reddy <span className="text-gradient">N P</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium text-slate-400 mb-8 font-display">
              AI/ML Engineer
            </h2>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Final-year engineering student specializing in systems-level optimization and real-time intelligent applications. Dedicated to building efficient, reliable, and high-performance AI products.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold transition-all flex items-center gap-2 group shadow-xl shadow-sky-500/20">
                View Projects
                <span className="group-hover:translate-x-1 transition-transform">
                  <ICONS.ArrowRight />
                </span>
              </a>
              <button onClick={() => window.print()} className="px-8 py-4 border border-slate-700 hover:border-sky-400 text-white rounded-xl font-bold transition-all flex items-center gap-2 hover:bg-sky-400/5">
                <ICONS.Download />
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-sky-500 to-indigo-500 opacity-20 blur-2xl rounded-3xl"></div>
                <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop" alt="Robotics Illustration" className="relative rounded-3xl shadow-2xl object-cover grayscale hover:grayscale-0 transition-all duration-700 w-full" />
              </div>
            </div>
            <div className="md:w-1/2">
              <h3 className="text-3xl font-bold text-white mb-6">Pioneering High-Performance AI</h3>
              <p className="text-lg leading-relaxed mb-6">
                Based in Bangalore, I am a final-year engineering student at KNS Institute of Technology. My passion lies at the intersection of <strong>Machine Learning</strong> and <strong>Systems Engineering</strong>.
              </p>
              <p className="text-lg leading-relaxed mb-8">
                I specialize in developing efficient solutions for edge computing, ranging from Dockerized Linux environments to advanced computer vision models. I strive to contribute to robotics products that require reliable, intelligent systems optimized for real-time performance.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl glass">
                  <h4 className="text-sky-400 font-bold text-xl mb-1">Education</h4>
                  <p className="text-sm">B.E. AI & ML (2022-2026)</p>
                </div>
                <div className="p-4 rounded-2xl glass">
                  <h4 className="text-sky-400 font-bold text-xl mb-1">Chess Rating</h4>
                  <p className="text-sm">FIDE Rated Player</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading subtitle="A comprehensive stack focused on performance, automation, and intelligent decision making.">
            Core Expertise
          </SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((category) => (
              <div key={category.title} className="p-8 rounded-3xl glass hover:border-sky-500/50 transition-all group">
                <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-6 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <ICONS.Cpu />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-medium border border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <SectionHeading subtitle="Showcasing my work in anomaly detection, computer vision, and systems architecture.">
            Featured Projects
          </SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div key={project.title} className="flex flex-col h-full rounded-3xl overflow-hidden glass hover:translate-y-[-8px] transition-all duration-300 group">
                <div className="h-48 overflow-hidden">
                   <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="text-[10px] uppercase tracking-wider font-bold text-sky-400 px-2 py-0.5 rounded border border-sky-400/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-sky-400 transition-colors">{project.title}</h3>
                  <p className="text-sm text-slate-400 mb-6 flex-grow">{project.description}</p>
                  <ul className="space-y-2 mb-6">
                    {project.outcomes.map((outcome, i) => (
                      <li key={i} className="text-xs text-slate-500 flex items-start gap-2">
                        <span className="text-sky-500 mt-1">•</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                    Case Study
                    <span className="group-hover/btn:translate-x-1 transition-transform"><ICONS.ArrowRight /></span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-bold text-white mb-10">Certifications</h3>
              <div className="space-y-6">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="p-6 rounded-2xl border border-slate-800 hover:border-sky-500/30 transition-all bg-slate-900/20 group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white group-hover:text-sky-400 transition-colors">{cert.title}</h4>
                      <span className="text-xs bg-sky-500/10 text-sky-400 px-2 py-1 rounded">{cert.issuer}</span>
                    </div>
                    {cert.badgeCount && <p className="text-sm text-slate-500">{cert.badgeCount}</p>}
                  </div>
                ))}
              </div>
            </div>
            <div id="achievements">
              <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <ICONS.Trophy />
                Chess & Beyond
              </h3>
              <div className="space-y-6">
                {ACHIEVEMENTS.map((achievement) => (
                  <div key={achievement.title} className="p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-all bg-slate-900/20 group">
                    <h4 className="font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{achievement.title}</h4>
                    <p className="text-sm text-slate-500">{achievement.description}</p>
                  </div>
                ))}
                <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/20">
                  <p className="text-sm italic text-indigo-300">
                    "Chess has taught me strategic thinking, pattern recognition, and decision-making under pressure—skills I apply directly to complex problem solving in AI/ML."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <SectionHeading subtitle="Currently seeking opportunities in AI, Robotics, and High-Performance Computing. Let's build the future together.">
              Get In Touch
            </SectionHeading>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <a href="mailto:kushalreddy9007@gmail.com" className="p-4 rounded-full glass hover:text-sky-400 transition-all hover:scale-110" title="Email">
                <ICONS.Mail />
              </a>
              <a href="https://linkedin.com/in/kushal-reddy-n-p" className="p-4 rounded-full glass hover:text-sky-400 transition-all hover:scale-110" title="LinkedIn">
                <ICONS.Linkedin />
              </a>
              <a href="https://github.com" className="p-4 rounded-full glass hover:text-sky-400 transition-all hover:scale-110" title="GitHub">
                <ICONS.Github />
              </a>
            </div>
            <div className="mt-16 p-8 rounded-3xl glass max-w-xl mx-auto">
              <p className="text-white font-bold mb-4 text-xl">Bangalore, India</p>
              <p className="text-slate-400 mb-8">+91 99808 14916</p>
              <a href="mailto:kushalreddy9007@gmail.com" className="text-2xl font-bold text-sky-400 hover:underline break-all">
                kushalreddy9007@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-lg font-bold font-display text-white">
            KUSHAL<span className="text-sky-400">REDDY</span>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Kushal Reddy N P. All rights reserved. Built with precision.
          </p>
          <div className="flex gap-4">
             <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

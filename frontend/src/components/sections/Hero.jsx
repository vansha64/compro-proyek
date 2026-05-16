import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Button from '../Button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern Infrastructure" 
          className="w-full h-full object-cover opacity-60"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://picsum.photos/1920/1080?construction';
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-20">
        <div className="max-w-3xl animate-slide-up">
          <div className="inline-flex items-center space-x-2 bg-accent/10 border border-accent/20 px-4 py-2 rounded-full text-accent font-semibold text-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span>BUILDING EXCELLENCE SINCE 1998</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Crafting Infrastructure <br /> 
            <span className="text-accent">For a Better Future.</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            From architectural design to massive infrastructure development, we deliver premium solutions with precision, safety, and innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Button to="/projects" variant="primary" className="group">
              Explore Our Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <button className="flex items-center space-x-3 text-white font-bold hover:text-accent transition-all group">
              <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all">
                <Play className="fill-white group-hover:fill-accent" size={16} />
              </div>
              <span>WATCH SHOWREEL</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 pt-10 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Projects Done</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">25+</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="hidden md:block">
              <div className="text-3xl font-bold text-white mb-1">150+</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Expert Engineers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute right-0 bottom-0 w-1/3 h-1/2 bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Hero;

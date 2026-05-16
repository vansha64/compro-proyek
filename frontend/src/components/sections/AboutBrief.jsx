import React from 'react';
import SectionHeader from '../SectionHeader';
import Button from '../Button';
import { CheckCircle2 } from 'lucide-react';

const AboutBrief = () => {
  const highlights = [
    'Expertise in Modern Architecture',
    'Safety First Work Culture',
    'Eco-friendly Construction Materials',
    'Timely Project Completion',
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
                alt="Modern Skyscraper" 
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'https://picsum.photos/800/600?building';
                }}
              />
            </div>
            {/* Floating Experience Box */}
            <div className="absolute -bottom-6 -right-6 md:right-10 bg-accent text-white p-8 rounded-2xl shadow-premium z-20 hidden sm:block">
              <div className="text-4xl font-bold mb-1">25+</div>
              <div className="text-sm font-semibold uppercase tracking-wider opacity-80">Years of Building Trust</div>
            </div>
            {/* Background Decorative Pattern */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-100 rounded-full z-0"></div>
          </div>

          {/* Content Side */}
          <div className="flex-1">
            <SectionHeader 
              subtitle="WHO WE ARE" 
              title="Building Legacy with Integrity and Innovation" 
            />
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Since our establishment, we have been at the forefront of the construction industry, delivering complex projects that transform landscapes and improve communities.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-accent" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Button to="/about" variant="primary">Read Our Story</Button>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-200">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="team" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-bold text-slate-900 block">50+ Expert Partners</span>
                  <span className="text-slate-500">Working with us</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrief;

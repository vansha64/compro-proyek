import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Building2, Home, HardHat, PenTool, Layout, Rocket } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { Link } from 'react-router-dom';

const fullServices = [
  { title: 'Commercial Construction', icon: Building2, desc: 'Large scale offices, retail spaces, and corporate headquarters.' },
  { title: 'Residential Development', icon: Home, desc: 'Luxury homes, apartment complexes, and gated communities.' },
  { title: 'Industrial Engineering', icon: HardHat, desc: 'Factories, energy plants, and specialized industrial facilities.' },
  { title: 'Architectural Planning', icon: Layout, desc: 'Master planning, urban design, and sustainable architecture.' },
  { title: 'Interior Architecture', icon: PenTool, desc: 'Full-service interior design and fit-out for premium spaces.' },
  { title: 'Project Management', icon: Rocket, desc: 'End-to-end management ensuring timelines, budgets, and quality.' },
];

const ServicesPage = () => {
  useDocumentTitle('Our Services');
  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container">
        <SectionHeader 
          subtitle="WHAT WE DO" 
          title="Comprehensive Solutions for Complex Challenges" 
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {fullServices.map((service, idx) => (
            <Link key={idx} to="/contact" className="group p-10 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-premium-hover transition-all duration-500 block">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed mb-4">{service.desc}</p>
              <span className="text-sm font-bold text-accent group-hover:translate-x-2 transition-transform inline-block">Learn More →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

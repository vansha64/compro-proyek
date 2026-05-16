import React from 'react';
import SectionHeader from '../components/SectionHeader';
import useDocumentTitle from '../hooks/useDocumentTitle';

const AboutPage = () => {
  useDocumentTitle('About Us');
  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container">
        <SectionHeader 
          subtitle="OUR JOURNEY" 
          title="Building Excellence Since 1998" 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
            <p>
              Founded on the principles of integrity, innovation, and craftsmanship, CONSTRUCTION has grown from a local contractor to a national leader in architecture and infrastructure.
            </p>
            <p>
              Our mission is to deliver high-quality, sustainable, and functional spaces that exceed our clients' expectations. We believe that every project is a partnership, and we treat every client's vision as our own.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-4xl font-bold text-accent mb-2">250+</h4>
                <p className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Employees</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-accent mb-2">15+</h4>
                <p className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Awards Won</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-premium h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1600880210160-0f4440dd6cd9?auto=format&fit=crop&q=80&w=2070" 
              alt="Professional Team Working" 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
              onError={(e) => {
                e.target.src = 'https://picsum.photos/800/600?team';
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Our Mission', desc: 'To provide innovative and sustainable construction solutions that create value for our clients and communities.' },
            { title: 'Our Vision', desc: 'To be the most trusted and respected construction firm, known for excellence, safety, and leadership.' },
            { title: 'Our Values', desc: 'Integrity, Quality, Safety, and Innovation are at the heart of everything we do.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

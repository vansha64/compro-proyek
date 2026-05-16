import React from 'react';
import SectionHeader from '../SectionHeader';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Robert Fox',
    position: 'CEO at TechCorp',
    content: 'The attention to detail and professional management shown by CONSTRUCTION was outstanding. They delivered our office complex ahead of schedule.',
    image: 'https://i.pravatar.cc/150?u=robert'
  },
  {
    name: 'Jane Cooper',
    position: 'Director at GreenLife',
    content: 'Their commitment to sustainable building practices is what set them apart. We are extremely happy with our new eco-friendly pavilion.',
    image: 'https://i.pravatar.cc/150?u=jane'
  },
  {
    name: 'Cameron Williamson',
    position: 'Project Manager',
    content: 'Professionalism at its best. From the first blueprint to the final brick, the team was communicative and highly skilled.',
    image: 'https://i.pravatar.cc/150?u=cameron'
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container">
        <SectionHeader 
          subtitle="CLIENT REVIEWS" 
          title="What Our Partners Say About Us" 
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-10 rounded-3xl relative group hover:bg-white hover:shadow-premium-hover transition-all duration-500 border border-transparent hover:border-slate-100">
              <div className="absolute top-10 right-10 text-slate-200 group-hover:text-accent/20 transition-colors">
                <Quote size={48} />
              </div>
              
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-slate-600 italic mb-8 relative z-10">
                "{item.content}"
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">{item.name}</h5>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">{item.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

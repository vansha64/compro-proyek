import React from 'react';
import Button from '../Button';

const CTA = () => {
  return (
    <section className="py-24">
      <div className="container">
        <div className="relative bg-slate-900 rounded-[2rem] overflow-hidden p-12 md:p-20 shadow-premium">
          {/* Decorative Pattern */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 skew-x-12 translate-x-1/4 pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to start your <br /> 
              <span className="text-accent">next big project?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Join hundreds of satisfied clients who have trusted us with their construction and architectural needs. Let's build something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/contact" variant="primary" className="px-10">Get a Free Quote</Button>
              <Button to="/contact" variant="outline" className="px-10 border-white/20 text-white hover:bg-white/10">Contact Support</Button>
            </div>
          </div>

          <div className="absolute bottom-10 right-10 hidden lg:block animate-bounce">
            <div className="w-20 h-20 bg-accent/20 rounded-full border border-accent/30 flex items-center justify-center backdrop-blur-sm">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                ↓
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

import React from 'react';

const SectionHeader = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h3 className="text-accent font-semibold uppercase tracking-wider text-sm mb-2">
        {subtitle}
      </h3>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
        {title}
      </h2>
      <div className={`mt-4 h-1.5 w-20 bg-accent rounded-full ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionHeader;

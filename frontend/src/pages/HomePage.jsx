import React from 'react';
import Hero from '../components/sections/Hero';
import AboutBrief from '../components/sections/AboutBrief';
import ServicesGrid from '../components/sections/ServicesGrid';
import ProjectGallery from '../components/sections/ProjectGallery';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import useDocumentTitle from '../hooks/useDocumentTitle';

const HomePage = () => {
  useDocumentTitle('Modern Architecture & Construction');
  return (
    <div className="animate-fade-in">
      <Hero />
      <AboutBrief />
      <ServicesGrid />
      <ProjectGallery />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default HomePage;

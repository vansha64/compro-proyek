import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../SectionHeader';
import { ArrowUpRight, X, ExternalLink, Loader2 } from 'lucide-react';
import Button from '../Button';
import api from '../../services/api';

const ProjectGallery = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects');
        setProjects(response.data.data.slice(0, 4)); // Show only first 4
      } catch (error) {
        console.error('Error fetching projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className="py-24 bg-white relative">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <SectionHeader 
            subtitle="OUR PORTFOLIO" 
            title="Masterpieces of Modern Engineering" 
          />
          <Link to="/projects" className="hidden md:block border-b-2 border-accent text-accent font-bold py-2 hover:text-accent-dark hover:border-accent-dark transition-all mb-4">
            VIEW ALL PROJECTS
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-accent" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <div 
                key={project.id || idx} 
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer block"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/800/600?random=${idx}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-accent font-bold text-sm uppercase tracking-widest mb-2 block">
                      {project.category}
                    </span>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      {project.title}
                    </h4>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 group-hover:bg-accent group-hover:text-white transition-colors">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <Link to="/projects" className="inline-block w-full mt-10 md:hidden border-2 border-slate-200 text-slate-900 font-bold py-4 rounded-xl text-center">
          VIEW ALL PROJECTS
        </Link>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></div>
          <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative z-10 animate-slide-up">
            <button 
              className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 text-white md:text-slate-900 rounded-full transition-all z-20"
              onClick={() => setSelectedProject(null)}
            >
              <X size={24} />
            </button>
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 h-[300px] lg:h-auto">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/800/600?random=modal`;
                  }}
                />
              </div>
              <div className="lg:w-1/2 p-8 md:p-12">
                <span className="text-accent font-bold text-sm uppercase tracking-widest mb-2 block">
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">
                  {selectedProject.title}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {selectedProject.description}
                </p>
                <div className="mt-10">
                  <Button to="/contact" className="w-full" onClick={() => setSelectedProject(null)}>
                    Enquire About This Project
                    <ExternalLink size={18} className="ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;

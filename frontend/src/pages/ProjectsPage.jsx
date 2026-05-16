import React, { useState, useEffect } from 'react';
import SectionHeader from '../components/SectionHeader';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { X, ExternalLink, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import api from '../services/api';

const ProjectsPage = () => {
  useDocumentTitle('Our Projects');
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects');
        setProjects(response.data.data);
      } catch (error) {
        console.error('Error fetching projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container">
        <SectionHeader 
          subtitle="OUR PORTFOLIO" 
          title="Showcasing Excellence in Every Project" 
        />
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-accent" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {projects.map((project, idx) => (
              <div 
                key={project.id || idx} 
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-[300px] rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/800/600?random=${idx}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      View Details
                    </div>
                  </div>
                </div>
                <span className="text-accent text-sm font-bold uppercase tracking-wider">{project.category}</span>
                <h4 className="text-xl font-bold text-slate-900 mt-2">{project.title}</h4>
              </div>
            ))}
          </div>
        )}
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
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Year</span>
                    <span className="font-bold">{selectedProject.date ? new Date(selectedProject.date).getFullYear() : '2025'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Status</span>
                    <span className="font-bold">{selectedProject.status}</span>
                  </div>
                </div>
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
    </div>
  );
};

export default ProjectsPage;

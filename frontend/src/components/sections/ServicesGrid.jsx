import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home, HardHat, PenTool, Layout, ChevronRight, X, CheckCircle2, Loader2 } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import Button from '../Button';
import api from '../../services/api';

const iconMap = {
  Building2: Building2,
  Home: Home,
  HardHat: HardHat,
  PenTool: PenTool,
  Layout: Layout,
};

const ServicesGrid = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services');
        setServices(response.data.data);
      } catch (error) {
        console.error('Error fetching services', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || Building2;
    return <IconComponent size={32} />;
  };

  const getModalIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || Building2;
    return <IconComponent size={40} />;
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container">
        <SectionHeader 
          subtitle="OUR SERVICES" 
          title="Excellence in Every Pillar of Construction" 
          centered 
        />
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-accent" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                onClick={() => setSelectedService(service)}
                className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm hover:shadow-premium-hover transition-all duration-500 group cursor-pointer hover:-translate-y-2 block"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                  {getIcon(service.icon)}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-accent transition-colors">
                  {service.title}
                </h4>
                <p className="text-slate-500 leading-relaxed mb-6">
                  {service.description.substring(0, 100)}...
                </p>
                <div className="flex items-center text-accent font-bold text-sm group-hover:translate-x-2 transition-all">
                  <span>LEARN MORE</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            ))}
            
            {/* View All Card */}
            <div className="bg-accent p-10 rounded-2xl flex flex-col justify-center items-center text-center text-white shadow-premium">
              <h4 className="text-2xl font-bold mb-4">Looking for a custom solution?</h4>
              <p className="opacity-80 mb-8">We offer tailored services to meet your specific project requirements.</p>
              <Link to="/contact" className="bg-white text-accent px-8 py-3 rounded-lg font-bold hover:bg-slate-100 transition-all">
                Contact Experts
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          ></div>
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10 animate-slide-up p-8 md:p-12">
            <button 
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-all"
              onClick={() => setSelectedService(null)}
            >
              <X size={24} />
            </button>
            
            <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
              {getModalIcon(selectedService.icon)}
            </div>
            
            <h3 className="text-3xl font-bold text-slate-900 mb-4">{selectedService.title}</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {selectedService.description}
            </p>
            
            <div className="space-y-4 mb-10">
              <h5 className="font-bold text-slate-900">Key Features:</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {['Premium Quality', 'Eco-Friendly', 'Expert Team', 'On-time Delivery'].map((feature, i) => (
                  <div key={i} className="flex items-center space-x-2 text-slate-600">
                    <CheckCircle2 size={18} className="text-accent" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <Button to="/contact" className="w-full py-4" onClick={() => setSelectedService(null)}>
              Enquire About This Service
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesGrid;

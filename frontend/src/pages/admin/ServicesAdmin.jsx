import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import Button from '../../components/Button';
import { Plus, Loader2, Building2, Home, HardHat, PenTool, Layout } from 'lucide-react';
import api from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

const iconMap = {
  Building2: Building2,
  Home: Home,
  HardHat: HardHat,
  PenTool: PenTool,
  Layout: Layout,
};

const ServicesAdmin = () => {
  const { addNotification } = useNotification();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await api.get('/services');
      setServices(response.data.data);
    } catch (error) {
      addNotification('Failed to fetch services', 'error');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { 
      header: 'Service Title', 
      accessor: 'title',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-accent">
            {React.createElement(iconMap[row.icon] || Building2, { size: 20 })}
          </div>
          <span className="font-bold text-slate-900">{row.title}</span>
        </div>
      )
    },
    { 
      header: 'Description', 
      accessor: 'description',
      render: (row) => (
        <span className="text-slate-500 text-sm line-clamp-1">{row.description}</span>
      )
    },
    { 
      header: 'Created At', 
      accessor: 'created_at',
      render: (row) => new Date(row.created_at).toLocaleDateString()
    },
  ];

  const handleAdd = () => {
    setCurrentService(null);
    setIsModalOpen(true);
  };

  const handleEdit = (service) => {
    setCurrentService(service);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await api.delete(`/services/${id}`);
        addNotification('Service deleted successfully', 'success');
        fetchServices();
      } catch (error) {
        addNotification('Failed to delete service', 'error');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      if (currentService) {
        await api.put(`/services/${currentService.id}`, data);
        addNotification('Service updated successfully', 'success');
      } else {
        await api.post('/services', data);
        addNotification('Service created successfully', 'success');
      }
      setIsModalOpen(false);
      fetchServices();
    } catch (error) {
      addNotification('Error saving service', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Manage Services</h2>
          <p className="text-slate-500">Add or edit the services offered by the company.</p>
        </div>
        <Button onClick={handleAdd} className="flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Service</span>
        </Button>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="text-accent animate-spin" size={40} />
          <p className="text-slate-500 font-medium">Loading services...</p>
        </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={services} 
          onEdit={handleEdit} 
          onDelete={(row) => handleDelete(row.id)} 
        />
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentService ? 'Edit Service' : 'Add New Service'}
      >
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Service Title</label>
            <input 
              name="title"
              type="text" 
              defaultValue={currentService?.title}
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
              placeholder="e.g. Architectural Design"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Icon Type</label>
            <select 
              name="icon"
              defaultValue={currentService?.icon || 'Building2'}
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
            >
              <option value="Building2">Commercial Building</option>
              <option value="Home">Residential / Home</option>
              <option value="HardHat">Construction / Industrial</option>
              <option value="Layout">Design / Architecture</option>
              <option value="PenTool">Planning / Tools</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Description</label>
            <textarea 
              name="description"
              rows="4"
              defaultValue={currentService?.description}
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all resize-none"
              placeholder="Describe what this service covers..."
              required
            ></textarea>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-xl transition-all"
              disabled={submitting}
            >
              Cancel
            </button>
            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                currentService ? 'Update Service' : 'Create Service'
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ServicesAdmin;

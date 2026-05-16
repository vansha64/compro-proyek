import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import Button from '../../components/Button';
import { Plus, Loader2 } from 'lucide-react';
import projectService from '../../services/projectService';
import { useNotification } from '../../context/NotificationContext';

const ProjectsAdmin = () => {
  const { addNotification } = useNotification();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectService.getAll();
      setProjects(data);
    } catch (error) {
      addNotification('Failed to fetch projects', 'error');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { 
      header: 'Project Name', 
      accessor: 'title',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
            <img src={row.image || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-slate-900">{row.title}</span>
        </div>
      )
    },
    { header: 'Category', accessor: 'category' },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          row.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
        }`}>
          {row.status}
        </span>
      )
    },
    { header: 'Date', accessor: 'date' },
  ];

  const handleAdd = () => {
    setCurrentProject(null);
    setIsModalOpen(true);
  };

  const handleEdit = (project) => {
    setCurrentProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = async (project) => {
    if (window.confirm(`Are you sure you want to delete ${project.title}?`)) {
      try {
        await projectService.delete(project.id);
        addNotification('Project deleted successfully', 'success');
        fetchProjects();
      } catch (error) {
        addNotification('Failed to delete project', 'error');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.target);
    
    try {
      if (currentProject) {
        // For update, Laravel might need _method: 'PUT' if using FormData
        formData.append('_method', 'PUT');
        await projectService.update(currentProject.id, formData);
        addNotification('Project updated successfully', 'success');
      } else {
        await projectService.create(formData);
        addNotification('Project created successfully', 'success');
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (error) {
      addNotification(error.response?.data?.message || 'Error saving project', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Manage Projects</h2>
          <p className="text-slate-500">Add, edit, or remove projects from the gallery.</p>
        </div>
        <Button onClick={handleAdd} className="flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Project</span>
        </Button>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="text-accent animate-spin" size={40} />
          <p className="text-slate-500 font-medium">Loading projects...</p>
        </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={projects} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentProject ? 'Edit Project' : 'Add New Project'}
      >
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Project Title</label>
            <input 
              name="title"
              type="text" 
              defaultValue={currentProject?.title}
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
              placeholder="Enter project name"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Category</label>
              <select 
                name="category"
                defaultValue={currentProject?.category}
                className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
              >
                <option>Architecture</option>
                <option>Construction</option>
                <option>Corporate</option>
                <option>Design</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Status</label>
              <select 
                name="status"
                defaultValue={currentProject?.status}
                className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
              >
                <option>In Progress</option>
                <option>Completed</option>
                <option>On Hold</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Project Image</label>
            <input 
              name="image"
              type="file" 
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all"
              accept="image/*"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Description</label>
            <textarea 
              name="description"
              rows="4"
              defaultValue={currentProject?.description}
              className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-all resize-none"
              placeholder="Tell us about the project..."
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
                currentProject ? 'Update Project' : 'Create Project'
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectsAdmin;

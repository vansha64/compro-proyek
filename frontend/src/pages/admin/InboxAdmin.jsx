import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Mail, Loader2, Trash2, CheckCircle, Eye } from 'lucide-react';
import api from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/admin/Modal';

const InboxAdmin = () => {
  const { addNotification } = useNotification();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await api.get('/contacts');
      setMessages(response.data.data);
    } catch (error) {
      addNotification('Failed to fetch messages', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (message) => {
    setSelectedMessage(message);
    setIsModalOpen(true);
    
    if (!message.is_read) {
      try {
        await api.get(`/contacts/${message.id}`);
        // Refresh local state to show it's read
        setMessages(prev => prev.map(m => m.id === message.id ? {...m, is_read: true} : m));
      } catch (error) {
        console.error('Failed to mark as read', error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await api.delete(`/contacts/${id}`);
        addNotification('Message deleted successfully', 'success');
        fetchMessages();
      } catch (error) {
        addNotification('Failed to delete message', 'error');
      }
    }
  };

  const columns = [
    { 
      header: 'From', 
      accessor: 'name',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-900">{row.name}</span>
          <span className="text-xs text-slate-500">{row.email}</span>
        </div>
      )
    },
    { header: 'Subject', accessor: 'subject' },
    { 
      header: 'Status', 
      accessor: 'is_read',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          row.is_read ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
        }`}>
          {row.is_read ? 'Read' : 'Unread'}
        </span>
      )
    },
    { 
      header: 'Date', 
      accessor: 'created_at',
      render: (row) => new Date(row.created_at).toLocaleDateString()
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Inquiries Inbox</h2>
        <p className="text-slate-500">Manage messages from your website's contact form.</p>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="text-accent animate-spin" size={40} />
          <p className="text-slate-500 font-medium">Loading messages...</p>
        </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={messages} 
          onEdit={handleView} // Using Edit button as View
          onDelete={(row) => handleDelete(row.id)} 
        />
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Message Details"
      >
        {selectedMessage && (
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500">From</p>
                <h4 className="text-lg font-bold text-slate-900">{selectedMessage.name}</h4>
                <p className="text-slate-600">{selectedMessage.email}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Date</p>
                <p className="font-medium">{new Date(selectedMessage.created_at).toLocaleString()}</p>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-slate-500 mb-1">Subject</p>
              <p className="text-lg font-bold text-slate-900">{selectedMessage.subject}</p>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <p className="text-sm text-slate-500 mb-2">Message</p>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedMessage.message}
              </p>
            </div>
            
            <div className="flex justify-end pt-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InboxAdmin;

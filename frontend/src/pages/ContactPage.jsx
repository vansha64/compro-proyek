import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Clock, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useNotification } from '../context/NotificationContext';

const ContactPage = () => {
  const { addNotification } = useNotification();
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      await api.post('/contact', data);
      addNotification('Thank you! Your message has been sent successfully.', 'success');
      e.target.reset();
    } catch (error) {
      addNotification(error.response?.data?.message || 'Failed to send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container">
        <SectionHeader 
          subtitle="GET IN TOUCH" 
          title="Ready to Build Your Vision?" 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          {/* Info Side */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-slate-900">Contact Information</h4>
              <p className="text-slate-500 text-lg">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Phone, title: 'Call Us', value: '+62 123 456 789' },
                { icon: Mail, title: 'Email Us', value: 'info@construction.com' },
                { icon: MapPin, title: 'Our Office', value: 'Jl. Sudirman No. 123, Jakarta' },
                { icon: Clock, title: 'Working Hours', value: 'Mon - Fri: 08:00 - 17:00' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">{item.title}</h5>
                    <p className="text-slate-500">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-premium">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    name="name"
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    name="email"
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Subject</label>
                <select 
                  name="subject"
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                  required
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Project Quotation">Project Quotation</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Careers">Careers</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea 
                  name="message"
                  rows="5" 
                  placeholder="How can we help you?" 
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all resize-none"
                  required
                ></textarea>
              </div>
              <Button type="submit" variant="primary" className="w-full py-4 text-lg" disabled={submitting}>
                {submitting ? (
                  <Loader2 className="animate-spin" size={24} />
                ) : (
                  'Send Message'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

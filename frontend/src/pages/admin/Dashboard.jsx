import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Briefcase, 
  Settings, 
  Mail,
  ArrowUpRight,
  Clock,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import api from '../../services/api';

const StatCard = ({ title, value, icon: Icon, trendValue, color, loading }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} />
      </div>
      <div className="flex items-center text-xs font-bold text-green-500">
        <ArrowUpRight size={14} className="mr-1" />
        {trendValue}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    {loading ? (
      <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-md mt-1"></div>
    ) : (
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    )}
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/dashboard');
        setData(response.data.data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const stats = [
    { 
      title: 'Total Projects', 
      value: data?.stats?.total_projects || '0', 
      icon: Briefcase, 
      trendValue: '+5%', 
      color: 'bg-blue-50 text-blue-600' 
    },
    { 
      title: 'Active Services', 
      value: data?.stats?.total_services || '0', 
      icon: Settings, 
      trendValue: '+2%', 
      color: 'bg-purple-50 text-purple-600' 
    },
    { 
      title: 'Unread Messages', 
      value: data?.stats?.unread_messages || '0', 
      icon: Mail, 
      trendValue: 'New', 
      color: 'bg-orange-50 text-orange-600' 
    },
    { 
      title: 'Total Inquiries', 
      value: data?.stats?.total_messages || '0', 
      icon: Users, 
      trendValue: '+10%', 
      color: 'bg-green-50 text-green-600' 
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Welcome Back, Admin!</h2>
        <p className="text-slate-500 mt-1">Here's what's happening with your website today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} loading={loading} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Messages */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Recent Inquiries</h3>
            <button className="text-accent text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-accent" /></div>
            ) : data?.recent_messages?.length > 0 ? (
              data.recent_messages.map((msg, idx) => (
                <div key={idx} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-sm">
                        <span className="font-bold text-slate-900">{msg.name}</span>
                        <span className="text-slate-500"> sent a message: </span>
                        <span className="font-bold text-slate-900">"{msg.subject}"</span>
                      </p>
                      <div className="flex items-center text-xs text-slate-400 mt-1">
                        <Clock size={12} className="mr-1" />
                        {new Date(msg.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  {msg.is_read ? (
                    <CheckCircle2 size={18} className="text-green-500" />
                  ) : (
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-10 text-center text-slate-500">No recent inquiries found.</div>
            )}
          </div>
        </div>

        {/* Quick Stats Placeholder */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">System Overview</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Project Completion</span>
                <span className="font-bold">88%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-accent"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Client Satisfaction</span>
                <span className="font-bold">96%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[96%] h-full bg-purple-500"></div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 mb-2">Tip of the day</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Don't forget to mark messages as read once you've responded to the client inquiries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

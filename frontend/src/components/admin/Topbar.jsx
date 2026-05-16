import React from 'react';
import { Menu, Bell, User, Search } from 'lucide-react';

const Topbar = ({ toggleSidebar }) => {
  return (
    <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-4 md:px-8 shrink-0">
      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
        >
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl w-72">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3 md:space-x-6">
        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-3 pl-6 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">Admin Project</p>
            <p className="text-xs text-slate-500 mt-1">Super Admin</p>
          </div>
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;

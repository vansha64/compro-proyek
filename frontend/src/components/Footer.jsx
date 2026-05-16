import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Share2, Globe, Link as LinkIcon, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">
                C
              </div>
              <span className="text-2xl font-bold tracking-tight">
                CONSTRUCT<span className="text-accent">ION</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Leading construction firm specializing in modern architecture, industrial contracting, and innovative digital infrastructure solutions.
            </p>
            <div className="flex space-x-4">
              {[MessageSquare, Share2, Globe, LinkIcon].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-accent hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all inline-block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Our Services
            </h4>
            <ul className="space-y-4 text-slate-400">
              <li>Residential Construction</li>
              <li>Commercial Projects</li>
              <li>Architectural Design</li>
              <li>Industrial Solutions</li>
              <li>Infrastructure Development</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-accent">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-400">
                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                <span>Jl. Sudirman No. 123, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Phone size={20} className="text-accent shrink-0" />
                <span>+62 123 456 789</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Mail size={20} className="text-accent shrink-0" />
                <span>info@construction.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2026 CONSTRUCTION. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

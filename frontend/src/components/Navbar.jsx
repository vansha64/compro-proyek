import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="container">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 relative z-[60]">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-accent/20">
              C
            </div>
            <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              CONSTRUCT<span className="text-accent">ION</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-accent relative py-2 ${
                  isActive(link.path) ? 'text-accent' : 'text-slate-700'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent rounded-full animate-width"></span>
                )}
              </Link>
            ))}
            <Link to="/contact">
              <button className="bg-slate-900 text-white px-8 py-3 rounded-lg text-sm font-black hover:bg-accent transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 uppercase tracking-widest">
                Get A Quote
              </button>
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-900 hover:text-accent relative z-[60] bg-white/50 backdrop-blur-sm rounded-lg border border-slate-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-screen w-[85%] sm:w-[400px] bg-white z-50 shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 pt-24 space-y-8 flex-grow overflow-y-auto">
            <p className="text-xs font-black text-accent uppercase tracking-[0.2em] mb-4">Main Menu</p>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-3xl font-black transition-all ${
                    isActive(link.path) 
                      ? 'text-accent translate-x-2' 
                      : 'text-slate-900 hover:text-accent hover:translate-x-2'
                  }`}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center justify-between">
                    <span>{link.name}</span>
                    <ArrowRight size={24} className={`${isActive(link.path) ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                </Link>
              ))}
            </nav>

            <div className="pt-10 border-t border-slate-100 space-y-6">
              <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Contact Info</p>
              <div className="space-y-4">
                <a href="tel:+62123456789" className="flex items-center space-x-4 text-slate-700 font-bold group">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                    <Phone size={18} />
                  </div>
                  <span>+62 123 456 789</span>
                </a>
                <a href="mailto:info@construction.com" className="flex items-center space-x-4 text-slate-700 font-bold group">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                    <Mail size={18} />
                  </div>
                  <span>info@construction.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="p-8 bg-slate-50">
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <button className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-accent/30 hover:bg-slate-900 transition-all uppercase tracking-widest">
                Get A Quote
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

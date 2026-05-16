import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', className = '', to, ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-dark shadow-premium hover:shadow-premium-hover focus:ring-accent',
    secondary: 'bg-white text-primary border border-slate-200 hover:border-accent hover:text-accent shadow-sm focus:ring-slate-200',
    outline: 'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-white focus:ring-accent',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100',
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;

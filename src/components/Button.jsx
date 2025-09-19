import React from 'react';

function Button({ children, variant = 'primary', size = 'md', onClick, disabled, className = '' }) {
  const baseClasses = 'font-medium rounded-lg transition-all duration-base flex items-center justify-center';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 disabled:bg-gray-300',
    secondary: 'bg-accent text-text-primary hover:bg-accent/90 disabled:bg-gray-300',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white disabled:border-gray-300 disabled:text-gray-300'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
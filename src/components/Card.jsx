import React from 'react';

function Card({ children, variant = 'default', className = '', onClick }) {
  const baseClasses = 'bg-surface rounded-lg p-4 transition-all duration-base';
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-card hover:shadow-lg transform hover:-translate-y-1'
  };

  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default Card;
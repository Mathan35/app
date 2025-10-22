import React from 'react';

const baseStyles = 'px-6 py-3 text-base font-semibold rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg focus:outline-none focus:ring-4';
const primaryStyles = 'bg-teal-500 text-white hover:bg-teal-600 focus:ring-teal-500/50';
const secondaryStyles = 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-300/50';
const disabledStyles = 'opacity-60 cursor-not-allowed transform-none shadow-none hover:bg-teal-500';

export const Button = ({ children, onClick, disabled = false, variant = 'primary', className = '' }) => {
  const variantClass = variant === 'primary' ? primaryStyles : secondaryStyles;
  const disabledClass = disabled ? disabledStyles : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantClass} ${disabledClass} ${className}`}
    >
      {children}
    </button>
  );
};
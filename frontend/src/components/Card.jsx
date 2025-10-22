import React from 'react';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white shadow-2xl rounded-xl p-8 transition duration-300 hover:shadow-3xl ${className}`}>
      {children}
    </div>
  );
};
import React from 'react';

export const ProgressBar = ({ progress }) => {
  if (progress <= 0 || progress >= 100) return null;
  return (
    <div className="w-full bg-gray-200 rounded-full h-3 my-6 shadow-inner overflow-hidden">
      <div
        className="bg-teal-500 h-full rounded-full transition-all duration-700 ease-out flex items-center justify-center"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <p className={`text-xs font-bold ${progress > 10 ? 'text-white' : 'text-teal-700'} mr-2`}>{progress}%</p>
      </div>
    </div>
  );
};
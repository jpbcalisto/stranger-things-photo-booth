import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="w-16 h-16 border-4 border-dashed border-red-500 rounded-full animate-spin"></div>
        <p className="text-zinc-300 text-lg">Communicating with the Upside Down...</p>
        <p className="text-zinc-500 text-sm">This can take a moment.</p>
    </div>
  );
};

export default LoadingSpinner;

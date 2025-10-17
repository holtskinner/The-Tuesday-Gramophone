
import React from 'react';
import { MusicNoteIcon } from './icons';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-amber-300 py-10">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <MusicNoteIcon className="w-10 h-10 text-amber-400" />
        </div>
      </div>
      <p className="mt-6 text-xl font-cinzel tracking-wider">Polishing the records...</p>
    </div>
  );
};

export default LoadingSpinner;

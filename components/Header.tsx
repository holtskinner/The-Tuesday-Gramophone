
import React from 'react';
import { GramophoneIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="text-center py-6 border-y-4 border-amber-400 bg-gray-800 bg-opacity-40">
       <div className="flex justify-center items-center gap-4">
        <GramophoneIcon className="w-8 h-8 text-amber-400 transform -rotate-12" />
        <h1 className="text-4xl sm:text-5xl font-bold text-amber-100 font-cinzel tracking-widest">
            The Tuesday Gramophone
        </h1>
        <GramophoneIcon className="w-8 h-8 text-amber-400 transform rotate-12" />
       </div>
      <p className="mt-3 text-lg text-amber-200 opacity-80">
        Fine Music, Served Once a Week
      </p>
    </header>
  );
};

export default Header;


import React from 'react';
import { Mood } from '../types';
import { UpbeatIcon, RelaxingIcon, MelancholyIcon, EnergeticIcon } from './icons';

interface MoodSelectorProps {
  onMoodSelect: (mood: Mood) => void;
  isLoading: boolean;
  selectedMood: Mood | null;
}

const moods: { name: Mood; icon: React.FC<React.SVGProps<SVGSVGElement>>; description: string; }[] = [
  { name: 'Upbeat', icon: UpbeatIcon, description: "For a lively afternoon." },
  { name: 'Relaxing', icon: RelaxingIcon, description: "For winding down the evening." },
  { name: 'Melancholy', icon: MelancholyIcon, description: "For reflective moments." },
  { name: 'Energetic', icon: EnergeticIcon, description: "To get the blood pumping." },
];

const MoodButton: React.FC<{
    mood: typeof moods[0], 
    onClick: () => void, 
    isDisabled: boolean,
    isSelected: boolean,
}> = ({ mood, onClick, isDisabled, isSelected }) => (
    <button
        onClick={onClick}
        disabled={isDisabled}
        className={`
            group flex-1 min-w-[200px] p-6 border-2 bg-gray-800 bg-opacity-60
            transition-all duration-300 ease-in-out text-center
            ${isSelected ? 'border-amber-300 scale-105 shadow-lg shadow-amber-500/10' : 'border-amber-600 hover:border-amber-300'}
            ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:bg-gray-700'}
        `}
    >
        <mood.icon className={`w-20 h-20 mx-auto transition-transform duration-300 ${isSelected ? 'text-amber-300' : 'text-amber-400 group-hover:text-amber-200'}`} />
        <h3 className="mt-4 text-2xl font-cinzel font-bold">{mood.name}</h3>
        <p className="mt-1 text-amber-200 opacity-80 text-sm">{mood.description}</p>
    </button>
);


const MoodSelector: React.FC<MoodSelectorProps> = ({ onMoodSelect, isLoading, selectedMood }) => {
  return (
    <section className="text-center">
      <h2 className="text-2xl font-cinzel text-amber-200">What is the mood for this Tuesday?</h2>
      <div className="mt-6 flex flex-wrap justify-center gap-6">
        {moods.map((mood) => (
          <MoodButton 
            key={mood.name} 
            mood={mood} 
            onClick={() => onMoodSelect(mood.name)} 
            isDisabled={isLoading}
            isSelected={selectedMood === mood.name}
          />
        ))}
      </div>
    </section>
  );
};

export default MoodSelector;

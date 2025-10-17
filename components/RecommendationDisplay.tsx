
import React from 'react';
import { Recommendation } from '../types';
import { MusicNoteIcon } from './icons';

interface RecommendationDisplayProps {
  recommendations: Recommendation[];
}

const RecommendationCard: React.FC<{ rec: Recommendation, index: number }> = ({ rec, index }) => (
  <div 
    className="bg-black bg-opacity-20 border-2 border-amber-500 p-6 flex flex-col items-center text-center"
    style={{ animation: `fadeInUp 0.5s ${index * 0.15}s ease-out both` }}
  >
    <MusicNoteIcon className="w-12 h-12 text-amber-400 mb-4" />
    <h3 className="text-2xl font-cinzel font-bold text-amber-100">{rec.song}</h3>
    <p className="text-lg text-amber-200 opacity-90">{rec.artist}</p>
    <div className="w-20 h-px bg-amber-500 my-4"></div>
    <p className="text-amber-50 italic">"{rec.reason}"</p>
  </div>
);

const RecommendationDisplay: React.FC<RecommendationDisplayProps> = ({ recommendations }) => {
  return (
    <section>
       <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {recommendations.map((rec, index) => (
          <RecommendationCard key={rec.song + rec.artist} rec={rec} index={index}/>
        ))}
      </div>
    </section>
  );
};

export default RecommendationDisplay;

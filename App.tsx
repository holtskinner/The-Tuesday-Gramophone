
import React, { useState, useCallback, useEffect } from 'react';
import { Mood, Recommendation } from './types';
import { getMusicRecommendations } from './services/geminiService';
import Header from './components/Header';
import MoodSelector from './components/MoodSelector';
import RecommendationDisplay from './components/RecommendationDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { GramophoneIcon } from './components/icons';

const App: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isTuesday, setIsTuesday] = useState<boolean>(false);

  useEffect(() => {
    // In a real app, you might use a server time, but for this client-side demo, user's local time is fine.
    // getDay() returns 0 for Sunday, 1 for Monday, 2 for Tuesday, etc.
    const dayOfWeek = new Date().getDay();
    setIsTuesday(dayOfWeek === 2);
  }, []);

  const handleMoodSelect = useCallback(async (mood: Mood) => {
    setSelectedMood(mood);
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const results = await getMusicRecommendations(mood);
      setRecommendations(results);
    } catch (err) {
      setError('The connection is fuzzy. Could not fetch recommendations. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const NotTuesdayDisplay = () => (
     <div className="text-center text-amber-200 opacity-70 flex flex-col items-center justify-center pt-24 pb-16">
        <GramophoneIcon className="w-24 h-24 text-amber-400 opacity-50 mb-6" />
        <p className="text-3xl font-cinzel">The Gramophone Sleeps...</p>
        <p className="mt-4 text-lg">Its melodies are reserved for Tuesdays alone.</p>
        <p className="mt-2 text-base">Please return on the appropriate day.</p>
      </div>
  );

  const TuesdayDisplay = () => (
    <>
      <main className="mt-8">
        <MoodSelector onMoodSelect={handleMoodSelect} isLoading={isLoading} selectedMood={selectedMood} />

        <div className="mt-12 min-h-[300px]">
          {isLoading && <LoadingSpinner />}
          {error && <p className="text-center text-red-400 text-lg bg-red-900 bg-opacity-30 p-4 border border-red-500 rounded-lg">{error}</p>}
          {!isLoading && !error && recommendations.length > 0 && (
            <RecommendationDisplay recommendations={recommendations} />
          )}
          {!isLoading && !error && recommendations.length === 0 && selectedMood === null && (
              <div className="text-center text-amber-200 opacity-70 flex flex-col items-center justify-center pt-16">
                <GramophoneIcon className="w-16 h-16 text-amber-400 opacity-50 mb-4" />
              <p className="text-xl font-cinzel">Awaiting Your Mood...</p>
              <p className="mt-2 text-base">Select an emotion to receive a curated playlist.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-900 bg-opacity-95 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        { isTuesday ? <TuesdayDisplay /> : <NotTuesdayDisplay /> }
        <footer className="text-center mt-16 text-amber-500 opacity-60 text-sm">
          <p>The Tuesday Gramophone &copy; {new Date().getFullYear()}. For Discerning Ears Only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

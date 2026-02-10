
import React, { useState, useEffect } from 'react';
import { Level } from '../types';
import { GoogleGenAI } from "@google/genai";

interface Props {
  level: Level;
  time: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onHome: () => void;
}

const SuccessScreen: React.FC<Props> = ({ level, time, onNextLevel, onReplay, onHome }) => {
  const [coachTip, setCoachTip] = useState<string>("Great job, Runner! Ready for the next one?");
  const [loadingCoach, setLoadingCoach] = useState(false);

  useEffect(() => {
    const fetchCoachTip = async () => {
      if (!process.env.API_KEY) return;
      setLoadingCoach(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `The player just completed a ${level.name} race in ${time.toFixed(2)} seconds. 
                    Act as a high-energy virtual running coach. 
                    Give a very short (max 15 words) funny or motivational tip for their next race.`
        });
        setCoachTip(response.text || coachTip);
      } catch (e) {
        console.error("Coach error", e);
      } finally {
        setLoadingCoach(false);
      }
    };

    fetchCoachTip();
  }, [time, level.name]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col bg-background-dark">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20 grayscale-[0.5]">
        <div className="h-full w-full bg-slate-800 flex flex-col items-center justify-end pb-32">
          <div className="w-full h-40 bg-zinc-700 relative">
            <div className="absolute top-1/2 w-full h-2 border-t-4 border-dashed border-white/30"></div>
          </div>
          <div className="mb-4">
            <span className="material-symbols-outlined text-white text-[80px]">directions_run</span>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-[2px]"></div>

      {/* Completion Modal */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md flex items-center justify-between mb-8">
          <button onClick={onHome} className="text-white bg-white/10 p-2 rounded-full active:scale-95 transition-transform">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight uppercase">Race Complete</h2>
          <div className="size-10"></div>
        </div>

        <div className="w-full max-w-md bg-background-dark/90 border border-white/10 rounded-xl p-8 shadow-2xl flex flex-col items-center text-center">
          <div className="mb-2">
            <span className="material-symbols-outlined text-primary text-[64px] animate-bounce">workspace_premium</span>
          </div>
          <h1 className="text-primary tracking-tight text-[48px] font-bold leading-none mb-6 italic uppercase">SUCCESS!</h1>

          <div className="w-full flex flex-col gap-4 mb-8">
            <div className="flex flex-col gap-1 rounded-xl p-6 bg-white/5 border border-white/5">
              <p className="text-white/60 text-sm font-medium uppercase tracking-widest">Your Time</p>
              <p className="text-white text-5xl font-bold tabular-nums">{time.toFixed(2)}s</p>
              <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p className={`text-primary text-xs font-bold uppercase ${loadingCoach ? 'animate-pulse' : ''}`}>
                  {loadingCoach ? 'Coach Gemini is thinking...' : `Coach Gemini: "${coachTip}"`}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col gap-3">
            <button 
              onClick={onNextLevel}
              className="flex items-center justify-center rounded-full h-14 bg-primary text-background-dark text-lg font-bold w-full active:scale-95 transition-transform shadow-lg shadow-primary/20"
            >
              <span className="truncate uppercase tracking-wider">Next Level</span>
              <span className="material-symbols-outlined ml-2 font-bold">fast_forward</span>
            </button>
            <button 
              onClick={onReplay}
              className="flex items-center justify-center rounded-full h-14 bg-white/10 text-white text-lg font-bold w-full active:scale-95 transition-transform border border-white/10"
            >
              <span className="truncate uppercase tracking-wider">Replay</span>
              <span className="material-symbols-outlined ml-2">replay</span>
            </button>
            <button 
              onClick={onHome}
              className="flex items-center justify-center rounded-full h-12 bg-transparent text-white/60 text-base font-medium w-full active:opacity-70 transition-opacity"
            >
              <span className="truncate uppercase tracking-widest text-xs">Return to Home</span>
              <span className="material-symbols-outlined ml-2 text-sm">home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;

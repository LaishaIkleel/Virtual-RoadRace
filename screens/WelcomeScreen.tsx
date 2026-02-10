
import React, { useState } from 'react';

interface Props {
  onStart: (name: string) => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  const [name, setName] = useState('');

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-background-dark">
      {/* Header */}
      <div className="flex items-center p-6 justify-end z-10">
        <div className="text-white flex size-12 items-center justify-center rounded-full bg-white/5">
          <span className="material-symbols-outlined text-2xl text-primary">emoji_events</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 z-10">
        <div className="w-full max-w-sm mb-12 flex flex-col items-center">
          <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse"></div>
            <div className="relative text-primary flex items-center justify-center">
              <span className="material-symbols-outlined !text-[120px] leading-none">directions_run</span>
            </div>
          </div>
          <h1 className="text-white text-4xl font-bold tracking-tighter text-center uppercase leading-none">
            Virtual<br/>
            <span className="text-primary italic">RoadRace</span>
          </h1>
          <p className="text-[#cbad90] mt-4 text-center font-medium opacity-80 uppercase tracking-widest text-xs">
            Tap to race. Be the fastest.
          </p>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-[#cbad90] text-sm font-semibold uppercase tracking-widest ml-4">Player Identity</label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-[#cbad90]">person</span>
              <input 
                className="form-input w-full rounded-full border-2 border-[#684d31]/30 bg-[#342618]/50 py-4 pl-12 pr-6 text-white placeholder:text-[#684d31] focus:border-primary focus:ring-0 transition-all outline-none" 
                placeholder="Enter Player Name" 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <button 
            onClick={() => onStart(name || 'RunnerX')}
            className="w-full bg-primary text-[#231a10] py-5 rounded-full text-lg font-bold tracking-[0.05em] shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <span>START RACE</span>
            <span className="material-symbols-outlined font-bold">play_arrow</span>
          </button>
        </div>
      </div>

      {/* Road background */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 perspective-road opacity-40">
        <div className="road-surface w-full h-[200%] flex justify-center">
          <div className="road-line top-[10%] opacity-20"></div>
          <div className="road-line top-[30%] opacity-40"></div>
          <div className="road-line top-[50%] opacity-60"></div>
          <div className="road-line top-[70%] opacity-80"></div>
          <div className="road-line top-[90%]"></div>
        </div>
      </div>

      <div className="p-6 text-center z-10">
        <p className="text-[#684d31] text-[10px] font-bold uppercase tracking-widest">
          v1.0.4 • © 2024 Kinetic Labs
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;

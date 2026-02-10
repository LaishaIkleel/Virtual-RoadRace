
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Level } from '../types';

interface Props {
  level: Level;
  onComplete: (time: number) => void;
  onBack: () => void;
}

const RaceScreen: React.FC<Props> = ({ level, onComplete, onBack }) => {
  const [distanceRemaining, setDistanceRemaining] = useState(level.distance);
  const [timer, setTimer] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [tapScale, setTapScale] = useState(1);
  const [activeLeg, setActiveLeg] = useState<'left' | 'right'>('left');
  const [roadOffset, setRoadOffset] = useState(0);
  
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const handleTap = useCallback(() => {
    if (isFinished) return;

    if (!isStarted) {
      setIsStarted(true);
      startTimeRef.current = Date.now();
      timerRef.current = window.setInterval(() => {
        setTimer((Date.now() - startTimeRef.current) / 1000);
      }, 10);
    }

    // Toggle legs on every tap
    setActiveLeg(prev => prev === 'left' ? 'right' : 'left');
    
    // Move road lines down on every tap (infinite scroll via background position)
    // We increment the offset; the CSS background-repeat handles the infinite loop
    setRoadOffset(prev => prev + 30);

    setDistanceRemaining(prev => {
      const next = Math.max(0, prev - 2.5);
      if (next === 0 && !isFinished) {
        setIsFinished(true);
        if (timerRef.current) clearInterval(timerRef.current);
        const finalTime = (Date.now() - startTimeRef.current) / 1000;
        setTimeout(() => onComplete(finalTime), 800);
      }
      return next;
    });

    setTapScale(1.05);
    setTimeout(() => setTapScale(1), 50);
  }, [isStarted, isFinished, onComplete]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const progress = ((level.distance - distanceRemaining) / level.distance) * 100;

  return (
    <div className="relative flex h-full w-full flex-col bg-background-dark overflow-hidden">
      {/* HUD */}
      <div className="absolute top-0 left-0 w-full z-20 flex items-center justify-between p-6 pt-12">
        <div className="flex flex-col gap-1 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 min-w-[140px]">
          <p className="text-white/60 text-xs font-medium uppercase tracking-widest">Remaining</p>
          <div className="flex items-baseline gap-1">
            <span className="text-primary text-3xl font-bold leading-tight">{Math.ceil(distanceRemaining)}</span>
            <span className="text-white/80 text-sm font-bold">m</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 min-w-[140px] items-end">
          <p className="text-white/60 text-xs font-medium uppercase tracking-widest">Time</p>
          <p className="text-white text-3xl font-bold leading-tight tabular-nums">{timer.toFixed(2)}s</p>
        </div>
      </div>

      {/* Gameplay Area */}
      <div className="relative flex-1 w-full bg-[#111] overflow-hidden">
        {/* Infinite Repeating Road Stripes */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div 
            className="w-3 h-full transition-[background-position] duration-150 ease-out"
            style={{ 
              backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.15) 60%, transparent 60%, transparent 100%)',
              backgroundSize: '100% 120px',
              backgroundRepeat: 'repeat-y',
              backgroundPositionY: `${roadOffset}px`,
              boxShadow: '0 0 15px rgba(255,255,255,0.05)'
            }}
          ></div>
        </div>

        {/* Runner Visual - Positioned lower down the screen */}
        <div 
          className="absolute bottom-[12%] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center transition-transform duration-75"
          style={{ transform: `translateX(-50%) scale(${tapScale})` }}
        >
          <div className="relative w-24 h-64 flex items-center justify-center">
            {/* Head */}
            <div className="absolute top-0 w-12 h-12 rounded-full border-4 border-primary bg-primary/20 shadow-[0_0_15px_rgba(244,140,37,0.3)]"></div>
            
            {/* Torso */}
            <div className="absolute top-12 w-3 h-20 bg-primary rounded-full shadow-[0_0_10px_rgba(244,140,37,0.2)]"></div>
            
            {/* Arms - Smaller */}
            <div className="absolute top-14 -left-3 w-2 h-12 bg-primary rounded-full origin-top rotate-[5deg] transition-transform duration-75"></div>
            <div className="absolute top-14 -right-3 w-2 h-12 bg-primary rounded-full origin-top -rotate-[5deg] transition-transform duration-75"></div>
            
            {/* Legs - Longer */}
            <div 
              className="absolute top-32 -left-3 w-3 bg-primary rounded-full origin-top transition-all duration-75"
              style={{ 
                height: isStarted && activeLeg === 'left' ? '24px' : '36px',
                transform: isStarted && activeLeg === 'left' ? 'translateY(-2px)' : 'none'
              }}
            ></div>
            <div 
              className="absolute top-32 -right-3 w-3 bg-primary rounded-full origin-top transition-all duration-75"
              style={{ 
                height: isStarted && activeLeg === 'right' ? '24px' : '36px',
                transform: isStarted && activeLeg === 'right' ? 'translateY(-2px)' : 'none'
              }}
            ></div>
          </div>
          
          {/* Shadow */}
          <div className="w-20 h-4 bg-black/50 blur-md rounded-[100%] mt-[-20px]"></div>
        </div>

        {/* Tap Indicator */}
        {!isStarted && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-4 opacity-30">
              <span className="material-symbols-outlined text-white text-6xl animate-bounce">touch_app</span>
              <p className="text-white text-lg font-medium tracking-widest uppercase">Tap to Run</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Progress */}
      <div className="bg-background-dark p-6 pb-12 flex flex-col gap-4 border-t border-white/5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-sm">flag</span>
            </div>
            <p className="text-white font-bold">Level {level.id}: {level.name}</p>
          </div>
          <p className="text-white/60 text-sm font-medium">{Math.floor(progress)}% Complete</p>
        </div>
        <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full shadow-[0_0_12px_rgba(244,140,37,0.5)] transition-all duration-150"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Interaction Layer */}
      <button 
        className="absolute inset-0 w-full h-full cursor-pointer z-30 opacity-0 active:opacity-10 transition-opacity bg-white"
        onClick={handleTap}
      >
        Tap Input
      </button>

      <div className="absolute top-4 left-4 z-40">
        <button 
          onClick={(e) => { e.stopPropagation(); onBack(); }}
          className="size-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white/80"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
      </div>
    </div>
  );
};

export default RaceScreen;

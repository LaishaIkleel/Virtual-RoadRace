
import React from 'react';
import { Player, Level } from '../types';

interface Props {
  player: Player;
  levels: Level[];
  onSelectLevel: (level: Level) => void;
  onViewLeaderboard: () => void;
}

const RaceSelectionScreen: React.FC<Props> = ({ player, levels, onSelectLevel, onViewLeaderboard }) => {
  return (
    <div className="flex h-full flex-col bg-background-dark">
      <header className="sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md px-6 pt-12 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-full bg-primary flex items-center justify-center border-2 border-primary shadow-[0_0_15px_rgba(244,140,37,0.4)]">
            <span className="material-symbols-outlined text-background-dark font-bold text-3xl">directions_run</span>
          </div>
          <div>
            <p className="text-xs text-primary/70 uppercase tracking-widest font-bold">Player Profile</p>
            <h2 className="text-xl font-bold leading-tight text-white">Welcome, {player.name}</h2>
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto overflow-x-hidden">
        <section className="mt-6 mb-8 flex justify-center">
          <div className="bg-[#342618] p-6 rounded-xl w-full border border-white/5 text-center">
            <p className="text-xs text-[#cbad90] mb-1 uppercase tracking-tight font-semibold">Global Standing</p>
            <p className="text-3xl font-bold text-primary">
              {player.rank > 0 ? `#${player.rank}` : '-'}
            </p>
            <p className="text-[10px] text-white/40 uppercase mt-1 tracking-widest">
              {player.rank > 0 ? 'Top 100 Runner' : 'Complete a race to rank'}
            </p>
          </div>
        </section>

        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold tracking-tight text-white">Select Race</h3>
          <span className="text-sm font-medium text-primary">Season 1</span>
        </div>

        <div className="space-y-6 pb-20">
          {levels.map((level) => (
            <div 
              key={level.id}
              onClick={() => level.unlocked && onSelectLevel(level)}
              className={`relative group transition-all ${!level.unlocked ? 'opacity-60 grayscale-[0.5]' : 'cursor-pointer active:scale-[0.98]'}`}
            >
              {level.unlocked && (
                <div className="absolute -inset-0.5 bg-primary rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              )}
              <div className="relative flex flex-col bg-[#342618] rounded-xl overflow-hidden shadow-xl border border-white/5">
                <div 
                  className="h-40 bg-cover bg-center relative" 
                  style={{ backgroundImage: `url("${level.imageUrl}")` }}
                >
                  {!level.unlocked && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                      <div className="bg-white/10 p-3 rounded-full backdrop-blur-md">
                        <span className="material-symbols-outlined text-white text-3xl">lock</span>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#342618] to-transparent"></div>
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-tighter ${level.unlocked ? 'bg-primary/20 text-primary' : 'bg-white/10 text-white/40'}`}>
                        {level.unlocked ? 'Unlocked' : 'Locked'}
                      </span>
                    </div>
                    <h4 className={`text-lg font-bold ${level.unlocked ? 'text-white' : 'text-slate-500'}`}>Level {level.id}: {level.name}</h4>
                    <p className="text-[#cbad90] text-sm">
                      {level.unlocked ? (level.bestTime ? `Best Time: ${level.bestTime}s` : 'Not attempted yet') : `Win previous race to unlock`}
                    </p>
                  </div>
                  {level.unlocked && (
                    <button className="bg-primary hover:bg-primary/90 text-background-dark h-12 w-12 rounded-full flex items-center justify-center transition-transform active:scale-95 shadow-lg shadow-primary/30">
                      <span className="material-symbols-outlined font-bold">play_arrow</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent z-30 flex justify-center">
        <button 
          onClick={onViewLeaderboard}
          className="w-full max-w-sm h-14 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center gap-2 border border-white/20 transition-all active:scale-95 shadow-lg"
        >
          <span className="material-symbols-outlined text-primary">leaderboard</span>
          <span className="font-bold uppercase tracking-widest text-sm">View Leaderboard</span>
        </button>
      </div>
    </div>
  );
};

export default RaceSelectionScreen;

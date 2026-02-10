
import React, { useState } from 'react';
import { Player, Level } from '../types';
import { MOCK_LEADERBOARD } from '../constants';

interface Props {
  onBack: () => void;
  player: Player;
  levels: Level[];
}

const LeaderboardScreen: React.FC<Props> = ({ onBack, player, levels }) => {
  const [selectedLevelId, setSelectedLevelId] = useState(1);

  // Get personal best for current selected level
  const currentLevel = levels.find(l => l.id === selectedLevelId);
  const personalBest = currentLevel?.bestTime;

  const formatTime = (timeSeconds?: number) => {
    if (timeSeconds === undefined) return "--:--.--";
    const minutes = Math.floor(timeSeconds / 60);
    const seconds = Math.floor(timeSeconds % 60);
    const ms = Math.floor((timeSeconds % 1) * 100);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-background-dark">
      <div className="flex flex-col bg-background-dark z-20">
        <div className="flex items-center px-4 py-6 justify-between pt-12">
          <button 
            onClick={onBack}
            className="flex size-10 items-center justify-center rounded-full bg-white/5 text-white transition-active active:scale-95"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-xl font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-white">Global Leaderboard</h2>
        </div>
        
        <div className="px-4 pb-4">
          <div className="flex h-12 items-center justify-center rounded-full bg-[#493622] p-1.5">
            {levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevelId(level.id)}
                className={`flex h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-semibold transition-all ${
                  selectedLevelId === level.id ? 'bg-primary text-white shadow-lg' : 'text-[#cbad90]'
                }`}
              >
                Level {level.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24 scrollbar-hide">
        <div className="mt-2 mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#cbad90] mb-3 px-1">Your Best</h3>
          <div className="flex items-center gap-4 bg-primary/20 border border-primary/30 rounded-2xl p-4 shadow-lg shadow-primary/5">
            <div className="relative">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 border-2 border-primary" 
                style={{ backgroundImage: `url("${player.avatarUrl}")` }}
              ></div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold h-6 w-6 flex items-center justify-center rounded-full border-2 border-background-dark">
                {player.rank}
              </div>
            </div>
            <div className="flex flex-col flex-1">
              <p className="text-white text-lg font-bold leading-none">{player.name || 'Runner_Pro'} (You)</p>
              <p className="text-[#cbad90] text-xs font-medium mt-1 uppercase">Personal Rank: #{player.rank}</p>
            </div>
            <div className="text-right">
              <p className="text-primary text-xl font-bold tabular-nums">{formatTime(personalBest)}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#cbad90] mb-3 px-1">Top Rankings</h3>
          <div className="space-y-2">
            {MOCK_LEADERBOARD.length > 0 ? MOCK_LEADERBOARD.map((entry) => (
              <div 
                key={entry.rank}
                className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/5 transition-colors hover:bg-white/10"
              >
                <div className={`flex items-center justify-center w-8 h-8 rounded-full font-black italic text-lg ${
                  entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                  entry.rank === 2 ? 'bg-slate-400/20 text-slate-400' :
                  entry.rank === 3 ? 'bg-orange-700/20 text-orange-700' :
                  'text-slate-500'
                }`}>
                  {entry.rank}
                </div>
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-10 w-10 border border-white/10" 
                  style={{ backgroundImage: `url("${entry.avatarUrl}")` }}
                ></div>
                <div className="flex flex-col flex-1">
                  <p className="text-white text-base font-bold">{entry.name}</p>
                </div>
                <div className="text-right flex items-center gap-2">
                  {entry.rank === 1 && <span className="material-symbols-outlined text-yellow-500 text-sm">emoji_events</span>}
                  <p className="text-white text-base font-bold tabular-nums">{entry.time}</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-white/20 italic">No rankings available yet</div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-10 flex justify-center">
        <button 
          onClick={onBack}
          className="w-full max-w-sm h-14 bg-primary text-white font-bold rounded-full flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="uppercase tracking-widest font-bold text-sm">Back to Home</span>
        </button>
      </div>
    </div>
  );
};

export default LeaderboardScreen;

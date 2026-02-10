
import React, { useState, useCallback, useEffect } from 'react';
import { ScreenType, Player, Level } from './types';
import { LEVELS } from './constants';
import WelcomeScreen from './screens/WelcomeScreen';
import RaceSelectionScreen from './screens/RaceSelectionScreen';
import RaceScreen from './screens/RaceScreen';
import SuccessScreen from './screens/SuccessScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(ScreenType.WELCOME);
  const [player, setPlayer] = useState<Player>({
    name: '',
    totalWins: 0,
    rank: 0, // 0 indicates unranked initially
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2tWG_mX6RkkZegRYBuhoub2cuk4UwVHM8eGU0v60EI1rVAcq_8gB98rvy5yn7DCeFaxB3DALf9tkOyBk5Kid40qp5Na00bO-ytR0odYyi0ecOoqg_O6mB0CYxb02MtCYo6aql5h9hLkvbDK-i30BMIVzzq_n19sSUaQ6fBQxE_2bCEtIaneJzsTT-qNEpIKdTzu21S9Al_ufeQ4bSgEAiv2vOx0hYhRUnS57PQvuBVw3uqP_gtV8aygrUdXfVjlWtJ4ek5BFOj6s'
  });
  
  const [levels, setLevels] = useState<Level[]>(LEVELS);
  const [selectedLevelId, setSelectedLevelId] = useState<number>(LEVELS[0].id);
  const [lastRaceTime, setLastRaceTime] = useState<number>(0);

  const selectedLevel = levels.find(l => l.id === selectedLevelId) || levels[0];

  const handleStartGame = (name: string) => {
    setPlayer(prev => ({ ...prev, name }));
    setCurrentScreen(ScreenType.RACE_SELECTION);
  };

  const handleSelectLevel = (level: Level) => {
    setSelectedLevelId(level.id);
    setCurrentScreen(ScreenType.RACE);
  };

  const handleRaceComplete = (time: number) => {
    setLastRaceTime(time);
    
    // Update rank if it was unranked
    if (player.rank === 0) {
      setPlayer(prev => ({ ...prev, rank: 82 }));
    }

    setLevels(prevLevels => {
      return prevLevels.map(level => {
        if (level.id === selectedLevelId) {
          const isFaster = !level.bestTime || time < level.bestTime;
          return {
            ...level,
            bestTime: isFaster ? parseFloat(time.toFixed(2)) : level.bestTime
          };
        }
        if (level.id === selectedLevelId + 1) {
          return { ...level, unlocked: true };
        }
        return level;
      });
    });
    
    setCurrentScreen(ScreenType.SUCCESS);
  };

  const handleNextLevel = () => {
    const nextLevel = levels.find(l => l.id === selectedLevelId + 1);
    if (nextLevel && nextLevel.unlocked) {
      setSelectedLevelId(nextLevel.id);
      setCurrentScreen(ScreenType.RACE);
    } else {
      setCurrentScreen(ScreenType.RACE_SELECTION);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case ScreenType.WELCOME:
        return <WelcomeScreen onStart={handleStartGame} />;
      case ScreenType.RACE_SELECTION:
        return (
          <RaceSelectionScreen 
            player={player} 
            levels={levels} 
            onSelectLevel={handleSelectLevel}
            onViewLeaderboard={() => setCurrentScreen(ScreenType.LEADERBOARD)}
          />
        );
      case ScreenType.RACE:
        return (
          <RaceScreen 
            level={selectedLevel} 
            onComplete={handleRaceComplete} 
            onBack={() => setCurrentScreen(ScreenType.RACE_SELECTION)} 
          />
        );
      case ScreenType.SUCCESS:
        return (
          <SuccessScreen 
            level={selectedLevel}
            time={lastRaceTime} 
            onNextLevel={handleNextLevel} 
            onReplay={() => setCurrentScreen(ScreenType.RACE)} 
            onHome={() => setCurrentScreen(ScreenType.RACE_SELECTION)}
          />
        );
      case ScreenType.LEADERBOARD:
        return <LeaderboardScreen onBack={() => setCurrentScreen(ScreenType.RACE_SELECTION)} player={player} levels={levels} />;
      default:
        return <WelcomeScreen onStart={handleStartGame} />;
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-background-dark overflow-hidden select-none">
      <div className="relative w-full max-w-[430px] h-full bg-background-dark shadow-2xl border-x border-white/5 overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;


export enum ScreenType {
  WELCOME = 'WELCOME',
  RACE_SELECTION = 'RACE_SELECTION',
  RACE = 'RACE',
  SUCCESS = 'SUCCESS',
  LEADERBOARD = 'LEADERBOARD',
}

export interface Player {
  name: string;
  totalWins: number;
  rank: number;
  avatarUrl?: string;
}

export interface Level {
  id: number;
  name: string;
  distance: number;
  unlocked: boolean;
  bestTime?: number;
  imageUrl: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  time: string;
  avatarUrl: string;
  isCurrentUser?: boolean;
}

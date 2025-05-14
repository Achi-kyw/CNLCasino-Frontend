export interface User {
  id: string;
  username: string;
  email: string;
  chips: number;
  avatar?: string;
  wins?: number;
  losses?: number;
}

export interface GameRoom {
  id: string;
  name: string;
  createdBy: string;
  maxPlayers: number;
  currentPlayers: number;
  smallBlind: number;
  bigBlind: number;
  minBuyIn: number;
  maxBuyIn: number;
  isPrivate: boolean;
  password?: string;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: (credential: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export type Card = {
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades';
  value: '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';
};

export interface PlayerState {
  id: string;
  username: string;
  avatar?: string;
  chips: number;
  bet: number;
  cards?: Card[];
  isActive: boolean;
  isFolded: boolean;
  isAllIn: boolean;
  position: number;
}

export enum GameAction {
  FOLD = 'fold',
  CHECK = 'check',
  CALL = 'call',
  BET = 'bet',
  RAISE = 'raise',
  ALL_IN = 'all_in'
}
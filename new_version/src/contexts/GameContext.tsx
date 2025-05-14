import React, { createContext, useState, useContext } from 'react';
import { GameRoom } from '../types';

interface GameContextType {
  rooms: GameRoom[];
  addRoom: (room: Omit<GameRoom, 'id' | 'createdAt'>) => void;
  joinRoom: (roomId: string) => void;
}

// Mock initial data
const initialRooms: GameRoom[] = [
  {
    id: '1',
    name: 'High Rollers Table',
    createdBy: 'player1',
    maxPlayers: 9,
    currentPlayers: 3,
    smallBlind: 50,
    bigBlind: 100,
    minBuyIn: 2000,
    maxBuyIn: 10000,
    isPrivate: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
  },
  {
    id: '2',
    name: 'Beginners Welcome',
    createdBy: 'player2',
    maxPlayers: 6,
    currentPlayers: 4,
    smallBlind: 5,
    bigBlind: 10,
    minBuyIn: 200,
    maxBuyIn: 1000,
    isPrivate: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 15) // 15 minutes ago
  },
  {
    id: '3',
    name: 'VIP Room',
    createdBy: 'player3',
    maxPlayers: 4,
    currentPlayers: 2,
    smallBlind: 200,
    bigBlind: 400,
    minBuyIn: 5000,
    maxBuyIn: 50000,
    isPrivate: true,
    password: 'vip123',
    createdAt: new Date(Date.now() - 1000 * 60 * 5) // 5 minutes ago
  }
];

const GameContext = createContext<GameContextType>({
  rooms: initialRooms,
  addRoom: () => {},
  joinRoom: () => {}
});

export const useGame = () => useContext(GameContext);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<GameRoom[]>(initialRooms);

  const addRoom = (roomData: Omit<GameRoom, 'id' | 'createdAt'>) => {
    const newRoom: GameRoom = {
      ...roomData,
      id: `${rooms.length + 1}`, // In a real app, this would be handled by the backend
      currentPlayers: 0, // New room starts with no players
      createdAt: new Date()
    };
    
    setRooms([...rooms, newRoom]);
  };

  const joinRoom = (roomId: string) => {
    // In a real app, this would make an API call to join the room
    // For now, we'll just update the player count
    setRooms(rooms.map(room => 
      room.id === roomId 
        ? { ...room, currentPlayers: room.currentPlayers + 1 } 
        : room
    ));
  };

  return (
    <GameContext.Provider value={{ rooms, addRoom, joinRoom }}>
      {children}
    </GameContext.Provider>
  );
};
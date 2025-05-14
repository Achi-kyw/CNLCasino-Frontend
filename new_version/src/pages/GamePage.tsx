import React from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import MainLayout from '../components/layout/MainLayout';

const GamePage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const { user } = useAuth();
  const { rooms } = useGame();
  
  const room = rooms.find(r => r.id === roomId);

  if (!room) {
    return (
      <MainLayout>
        <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Table Not Found</h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            The poker table you're looking for doesn't exist or may have been closed.
          </p>
          <a 
            href="/dashboard" 
            className="inline-flex items-center justify-center px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
          >
            Return to Lobby
          </a>
        </div>
      </MainLayout>
    );
  }

  // In a real application, we would implement the full poker game UI here
  // For this example, we'll just show a placeholder with basic table information
  return (
    <MainLayout>
      <div className="bg-neutral-900 rounded-xl overflow-hidden">
        <div className="bg-emerald-800 p-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-white">{room.name}</h1>
            <div className="bg-black bg-opacity-30 px-3 py-1 rounded-full text-amber-400 text-sm">
              Blinds: {room.smallBlind}/{room.bigBlind}
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-8 text-center">
            <div className="inline-block bg-emerald-900 p-4 rounded-full mb-2">
              <span className="text-emerald-400 text-sm">Pot</span>
              <p className="text-amber-400 text-2xl font-bold">0</p>
            </div>
            
            <div className="flex justify-center space-x-4 mt-4">
              {/* Community cards would go here */}
              {Array(5).fill(0).map((_, i) => (
                <div 
                  key={i} 
                  className="w-16 h-24 bg-neutral-800 rounded-lg border border-neutral-700"
                ></div>
              ))}
            </div>
          </div>
          
          <div className="relative h-96 bg-emerald-900 rounded-full border-8 border-emerald-800">
            {/* This would be the poker table with player positions */}
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white text-lg font-medium">
                Game implementation would go here
              </p>
            </div>
            
            {/* Example player position */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="flex flex-col items-center">
                <div className="mb-2">
                  {/* Player cards would go here */}
                  <div className="flex space-x-2">
                    <div className="w-12 h-16 bg-white rounded-md shadow-md"></div>
                    <div className="w-12 h-16 bg-white rounded-md shadow-md"></div>
                  </div>
                </div>
                
                <div className="bg-black bg-opacity-50 p-2 rounded-lg text-center">
                  <p className="text-white text-sm font-medium">{user?.username}</p>
                  <p className="text-amber-400 text-xs">{user?.chips} chips</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex justify-center space-x-4">
            <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
              Fold
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Check
            </button>
            <button className="px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600">
              Call
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
              Raise
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default GamePage;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import MainLayout from '../components/layout/MainLayout';
import GameRoomCard from '../components/dashboard/GameRoomCard';
import CreateRoomForm from '../components/dashboard/CreateRoomForm';
import Button from '../components/ui/Button';
import { PlusCircle, Filter, RefreshCw } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { rooms, addRoom, joinRoom } = useGame();
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [blindFilter, setBlindFilter] = useState<number | null>(null);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleCreateRoom = (formData: {
    name: string;
    maxPlayers: number;
    smallBlind: number;
    bigBlind: number;
    minBuyIn: number;
    maxBuyIn: number;
    isPrivate: boolean;
    password?: string;
  }) => {
    addRoom({
      ...formData,
      createdBy: user.id,
      currentPlayers: 0
    });
    setIsCreatingRoom(false);
  };

  const handleJoinRoom = (roomId: string) => {
    joinRoom(roomId);
    navigate(`/game/${roomId}`);
  };

  const handleRefresh = () => {
    // In a real app, this would fetch the latest room data from the server
    console.log('Refreshing room list...');
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const filterRooms = () => {
    if (!blindFilter) return rooms;
    
    return rooms.filter(room => {
      if (blindFilter === 10) return room.bigBlind <= 10;
      if (blindFilter === 50) return room.bigBlind > 10 && room.bigBlind <= 50;
      if (blindFilter === 100) return room.bigBlind > 50 && room.bigBlind <= 100;
      if (blindFilter === 500) return room.bigBlind > 100;
      return true;
    });
  };

  const filteredRooms = filterRooms();

  return (
    <MainLayout>
      {isCreatingRoom ? (
        <CreateRoomForm 
          onSubmit={handleCreateRoom} 
          onCancel={() => setIsCreatingRoom(false)} 
        />
      ) : (
        <>
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                  Poker Lobby
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Join an existing table or create your own
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex flex-wrap gap-2">
                <Button
                  onClick={toggleFilters}
                  variant="outline"
                  leftIcon={<Filter size={16} />}
                >
                  Filters
                </Button>
                <Button
                  onClick={handleRefresh}
                  variant="outline"
                  leftIcon={<RefreshCw size={16} />}
                >
                  Refresh
                </Button>
                <Button
                  onClick={() => setIsCreatingRoom(true)}
                  leftIcon={<PlusCircle size={16} />}
                >
                  Create Table
                </Button>
              </div>
            </div>

            {showFilters && (
              <div className="bg-white dark:bg-neutral-900 rounded-lg p-4 mb-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
                <h3 className="font-medium mb-3">Filter Tables</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setBlindFilter(null)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      blindFilter === null
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    All Stakes
                  </button>
                  <button
                    onClick={() => setBlindFilter(10)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      blindFilter === 10
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    Low Stakes (≤ 10)
                  </button>
                  <button
                    onClick={() => setBlindFilter(50)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      blindFilter === 50
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    Medium Stakes (11-50)
                  </button>
                  <button
                    onClick={() => setBlindFilter(100)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      blindFilter === 100
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    High Stakes (51-100)
                  </button>
                  <button
                    onClick={() => setBlindFilter(500)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      blindFilter === 500
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    VIP Tables (&gt; 100)
                  </button>
                </div>
              </div>
            )}
          </div>

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map(room => (
                <GameRoomCard 
                  key={room.id} 
                  room={room} 
                  onJoin={handleJoinRoom} 
                />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 text-center border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-lg font-medium mb-2">No tables available</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                {blindFilter 
                  ? "No tables match your current filters. Try adjusting them or create your own table."
                  : "There are no active poker tables right now. Be the first to create one!"}
              </p>
              <Button
                onClick={() => setIsCreatingRoom(true)}
                leftIcon={<PlusCircle size={16} />}
              >
                Create Table
              </Button>
            </div>
          )}
        </>
      )}
    </MainLayout>
  );
};

export default DashboardPage;
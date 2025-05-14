import React from 'react';
import { GameRoom } from '../../types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card';
import Button from '../ui/Button';
import { Clock, Lock, Users } from 'lucide-react';

interface GameRoomCardProps {
  room: GameRoom;
  onJoin: (roomId: string) => void;
}

const GameRoomCard: React.FC<GameRoomCardProps> = ({ room, onJoin }) => {
  // Format time since creation
  const getTimeSinceCreation = () => {
    const now = new Date();
    const createdAt = new Date(room.createdAt);
    const diffMs = now.getTime() - createdAt.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) {
      return `${diffMins} min${diffMins === 1 ? '' : 's'} ago`;
    } else {
      const diffHours = Math.floor(diffMins / 60);
      return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    }
  };

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">
            {room.name}
            {room.isPrivate && (
              <Lock className="inline-block ml-2 h-4 w-4 text-amber-500" />
            )}
          </CardTitle>
          <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full">
            {room.smallBlind}/{room.bigBlind}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="space-y-3">
          <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
            <Users className="h-4 w-4 mr-2" />
            <span>
              {room.currentPlayers}/{room.maxPlayers} players
            </span>
          </div>
          <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
            <Clock className="h-4 w-4 mr-2" />
            <span>Created {getTimeSinceCreation()}</span>
          </div>
          <div className="text-sm">
            <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
              <span>Buy-in Range:</span>
              <span className="font-medium">{room.minBuyIn} - {room.maxBuyIn}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
        <Button
          variant="primary"
          fullWidth
          onClick={() => onJoin(room.id)}
          className="mt-2"
        >
          Join Table
        </Button>
      </CardFooter>
    </Card>
  );
};

export default GameRoomCard;
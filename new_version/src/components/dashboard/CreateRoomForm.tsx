import React, { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { PlusCircle, X } from 'lucide-react';

interface CreateRoomFormProps {
  onSubmit: (formData: {
    name: string;
    maxPlayers: number;
    smallBlind: number;
    bigBlind: number;
    minBuyIn: number;
    maxBuyIn: number;
    isPrivate: boolean;
    password?: string;
  }) => void;
  onCancel: () => void;
}

const CreateRoomForm: React.FC<CreateRoomFormProps> = ({ onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [maxPlayers, setMaxPlayers] = useState(9);
  const [smallBlind, setSmallBlind] = useState(5);
  const [bigBlind, setBigBlind] = useState(10);
  const [minBuyIn, setMinBuyIn] = useState(200);
  const [maxBuyIn, setMaxBuyIn] = useState(2000);
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!name.trim()) {
      newErrors.name = 'Room name is required';
    }
    
    if (maxPlayers < 2 || maxPlayers > 9) {
      newErrors.maxPlayers = 'Players must be between 2 and 9';
    }
    
    if (smallBlind <= 0) {
      newErrors.smallBlind = 'Small blind must be greater than 0';
    }
    
    if (bigBlind <= smallBlind) {
      newErrors.bigBlind = 'Big blind must be greater than small blind';
    }
    
    if (minBuyIn < bigBlind * 20) {
      newErrors.minBuyIn = `Min buy-in should be at least ${bigBlind * 20} (20x big blind)`;
    }
    
    if (maxBuyIn <= minBuyIn) {
      newErrors.maxBuyIn = 'Max buy-in must be greater than min buy-in';
    }
    
    if (isPrivate && !password) {
      newErrors.password = 'Password is required for private rooms';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        name,
        maxPlayers,
        smallBlind,
        bigBlind,
        minBuyIn,
        maxBuyIn,
        isPrivate,
        password: isPrivate ? password : undefined
      });
    }
  };

  const playerOptions = [
    { value: '2', label: '2 Players' },
    { value: '4', label: '4 Players' },
    { value: '6', label: '6 Players' },
    { value: '9', label: '9 Players' }
  ];

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">Create New Table</h2>
        <button 
          onClick={onCancel}
          className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
        >
          <X size={24} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Table Name"
          id="room-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="High Stakes Poker"
          error={errors.name}
          fullWidth
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Max Players"
            id="max-players"
            options={playerOptions}
            value={String(maxPlayers)}
            onChange={(value) => setMaxPlayers(Number(value))}
            error={errors.maxPlayers}
          />
          
          <div className="flex space-x-4">
            <Input
              label="Small Blind"
              type="number"
              id="small-blind"
              value={smallBlind}
              onChange={(e) => setSmallBlind(Number(e.target.value))}
              error={errors.smallBlind}
              fullWidth
            />
            
            <Input
              label="Big Blind"
              type="number"
              id="big-blind"
              value={bigBlind}
              onChange={(e) => setBigBlind(Number(e.target.value))}
              error={errors.bigBlind}
              fullWidth
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Min Buy-in"
            type="number"
            id="min-buyin"
            value={minBuyIn}
            onChange={(e) => setMinBuyIn(Number(e.target.value))}
            error={errors.minBuyIn}
            fullWidth
          />
          
          <Input
            label="Max Buy-in"
            type="number"
            id="max-buyin"
            value={maxBuyIn}
            onChange={(e) => setMaxBuyIn(Number(e.target.value))}
            error={errors.maxBuyIn}
            fullWidth
          />
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="is-private"
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.target.checked)}
            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-neutral-300 rounded"
          />
          <label htmlFor="is-private" className="ml-2 block text-sm text-neutral-700 dark:text-neutral-300">
            Private Table (Password Protected)
          </label>
        </div>
        
        {isPrivate && (
          <Input
            label="Table Password"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            error={errors.password}
            fullWidth
          />
        )}
        
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            leftIcon={<PlusCircle size={18} />}
          >
            Create Table
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateRoomForm;
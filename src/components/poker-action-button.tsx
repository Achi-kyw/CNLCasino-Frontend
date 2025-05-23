"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ActionType = "check" | "call" | "raise" | "fold" | "bet";

type PokerActionButtonsProps = {
  onAction: (action: ActionType, amount?: number) => void;
  canCheck: boolean;
  callAmount: number;
  minRaise?: number;
  maxRaise?: number;
};

export function PokerActionButtons({
  onAction,
  canCheck,
  callAmount,
  minRaise = 20,
  maxRaise = 1000,
}: PokerActionButtonsProps) {
  const [showRaiseInput, setShowRaiseInput] = useState(false);
  const [raiseAmount, setRaiseAmount] = useState<number | "">(minRaise);
  const [error, setError] = useState<string | null>(null);

  const handleRaiseConfirm = () => {
    if (raiseAmount === "") {
      setError("Please enter a raise amount.");
      return;
    }

    if (raiseAmount < minRaise || raiseAmount > maxRaise) {
      setError(`Raise must be between $${minRaise} and $${maxRaise}.`);
      return;
    }

    onAction("raise", raiseAmount);
    setShowRaiseInput(false);
    setRaiseAmount(minRaise);
    setError(null);
  };

  return (
    <div className="flex flex-col items-center mt-6 gap-2 text-white">
      {!showRaiseInput ? (
        <div className="flex flex-wrap gap-4 justify-center">
          {canCheck ? (
            <Button
              variant="outline"
              onClick={() => onAction("check")}
              className="w-24 border-gray-600 text-white hover:bg-gray-700"
            >
              Check
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => onAction("call")}
              className="w-24 border-green-600 text-green-400 hover:bg-green-800"
            >
              Call ${callAmount}
            </Button>
          )}

          <Button
            onClick={() => setShowRaiseInput(true)}
            className="w-24 bg-yellow-600 hover:bg-yellow-700 text-white"
          >
            Raise
          </Button>

          <Button
            onClick={() => onAction("bet", raiseAmount as number)}
            className="w-24 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Bet
          </Button>

          <Button
            variant="destructive"
            onClick={() => onAction("fold")}
            className="w-24 bg-red-600 hover:bg-red-700 text-white"
          >
            Fold
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-2 items-center">
            <Input
              type="number"
              className="w-24 bg-gray-800 border border-gray-600 text-white placeholder:text-gray-400"
              min={minRaise}
              max={maxRaise}
              value={raiseAmount}
              onChange={(e) => {
                const val = e.target.value;
                setRaiseAmount(val === "" ? "" : parseInt(val, 10));
                setError(null);
              }}
              placeholder={`$${minRaise} - $${maxRaise}`}
            />
            <Button
              onClick={handleRaiseConfirm}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Confirm
            </Button>
            <Button
              variant="ghost"
              onClick={() => setShowRaiseInput(false)}
              className="text-gray-400 hover:text-white"
            >
              Cancel
            </Button>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
      )}
    </div>
  );
}

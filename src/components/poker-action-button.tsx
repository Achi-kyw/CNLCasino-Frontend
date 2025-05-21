"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ActionType = "check" | "call" | "raise" | "fold";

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
    <div className="flex flex-col items-center mt-6 gap-2">
      {!showRaiseInput ? (
        <div className="flex gap-4">
          {canCheck ? (
            <Button
              variant="outline"
              onClick={() => onAction("check")}
              className="w-24"
            >
              Check
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => onAction("call")}
              className="w-24"
            >
              Call ${callAmount}
            </Button>
          )}

          <Button
            variant="default"
            onClick={() => setShowRaiseInput(true)}
            className="w-24"
          >
            Raise
          </Button>

          <Button
            variant="destructive"
            onClick={() => onAction("fold")}
            className="w-24"
          >
            Fold
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-2 items-center">
            <Input
              type="number"
              className="w-24"
              min={minRaise}
              max={maxRaise}
              value={raiseAmount}
              onChange={(e) => {
                const val = e.target.value;
                setRaiseAmount(val === "" ? "" : parseInt(val, 10));
                setError(null);
              }}
            />
            <Button onClick={handleRaiseConfirm}>Confirm</Button>
            <Button variant="ghost" onClick={() => setShowRaiseInput(false)}>
              Cancel
            </Button>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
      )}
    </div>
  );
}

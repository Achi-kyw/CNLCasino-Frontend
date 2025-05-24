"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ActionType = "check" | "call" | "raise" | "fold" | "bet";

type PokerActionButtonsProps = {
  onAction: (action: ActionType, amount?: number) => void;
  canCheck: boolean;
  canBet: boolean;
  canRaise: boolean;
  canCall: boolean;
  callAmount: number;
  minRaise: number;
  maxRaise: number;
  bigBlind: number;
};

export function PokerActionButtons({
  onAction,
  canCheck,
  canCall,
  canBet,
  canRaise,
  callAmount,
  minRaise,
  maxRaise,
}: PokerActionButtonsProps) {
  const [showAmountInput, setShowAmountInput] = useState<
    "bet" | "raise" | null
  >(null);
  const [amount, setAmount] = useState<number | "">(minRaise);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = () => {
    if (amount === "") {
      setError("請輸入金額");
      return;
    }

    if (amount < minRaise || amount > maxRaise) {
      setError(`金額必須介於 $${minRaise} 和 $${maxRaise} 之間`);
      return;
    }

    onAction(showAmountInput!, amount);
    setShowAmountInput(null);
    setAmount(minRaise);
    setError(null);
  };

  return (
    <div className="flex flex-col items-center mt-6 gap-2 text-white">
      {!showAmountInput ? (
        <div className="flex flex-wrap gap-4 justify-center">
          {canCheck ? (
            <Button
              variant="outline"
              onClick={() => onAction("check")}
              className="w-24 border-gray-500 text-black hover:bg-gray-700"
            >
              Check
            </Button>
          ) : canCall ? (
            <Button
              variant="outline"
              onClick={() => onAction("call", callAmount)}
              className="w-24 border-green-600 text-green-400 hover:bg-green-800"
            >
              Call ${callAmount}
            </Button>
          ) : null}

          {canBet && (
            <Button
              onClick={() => setShowAmountInput("bet")}
              className="w-24 bg-blue-600 hover:bg-blue-700 text-white"
            >
              Bet
            </Button>
          )}

          {canRaise && (
            <Button
              onClick={() => setShowAmountInput("raise")}
              className="w-24 bg-yellow-600 hover:bg-yellow-700 text-white"
            >
              Raise
            </Button>
          )}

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
              value={amount}
              onChange={(e) => {
                const val = e.target.value;
                setAmount(val === "" ? "" : parseInt(val, 10));
                setError(null);
              }}
              placeholder={`$${minRaise} - $${maxRaise}`}
            />
            <Button
              onClick={handleConfirm}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Confirm
            </Button>
            <Button
              variant="ghost"
              onClick={() => setShowAmountInput(null)}
              className="text-gray-400 hover:text-white"
            >
              Cancel
            </Button>
          </div>
          {showAmountInput === "raise" && (
            <p className="text-sm text-gray-300 mb-2 mt-3">
              Set the amount you want to{" "}
              <span className="text-yellow-400 font-medium">raise to</span>
            </p>
          )}

          {showAmountInput === "bet" && (
            <p className="text-sm text-gray-300 mb-2 mt-3">
              Set the amount you want to{" "}
              <span className="text-blue-400 font-medium">bet</span>
            </p>
          )}

          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";

interface CountdownProps {
  timeoutSeconds: number;
  onTimeout?: () => void; // Optional callback when the timer reaches 0
}

export function Countdown({ timeoutSeconds, onTimeout }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(timeoutSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimeout) onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, [onTimeout]);

  return (
    <div className="text-center text-lg font-bold text-yellow-400">
      倒數計時: {timeLeft} 秒
    </div>
  );
}
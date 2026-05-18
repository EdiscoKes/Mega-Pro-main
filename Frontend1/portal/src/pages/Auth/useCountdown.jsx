import { useEffect, useState } from "react";

export const useCountdown = (seconds = 60) => {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  return { timeLeft, reset: () => setTimeLeft(seconds) };
};
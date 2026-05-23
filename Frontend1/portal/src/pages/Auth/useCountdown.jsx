// import { useEffect, useState } from "react";

// export const useCountdown = (seconds = 60) => {
//   const [timeLeft, setTimeLeft] = useState(seconds);

//   useEffect(() => {
//     if (timeLeft <= 0) return;

//     const timer = setInterval(() => {
//       setTimeLeft((t) => t - 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [timeLeft]);

//   return { timeLeft, reset: () => setTimeLeft(seconds) };
// };


// src/pages/Auth/useCountdown.js
import { useEffect, useState } from "react";

export const useCountdown = (seconds = 60) => {
  const [timeLeft, setTimeLeft] = useState(0); // starts at 0, only counts when reset

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  return { timeLeft, reset: () => setTimeLeft(seconds) };
};
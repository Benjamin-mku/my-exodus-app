import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const countDownDate = new Date(targetDate).getTime();

    const x = setInterval(function() {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });

      if (distance < 0) {
        clearInterval(x);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => {
      clearInterval(x);
    };
  }, [targetDate]);

  return (
    <div className="flex justify-center items-center space-x-2 md:space-x-4 text-lg md:text-xl font-bold mb-4">
      <div className="flex flex-col items-center">
        <span className="text-yellow-400">{timeLeft.days}</span>
        <span className="text-xs text-gray-400">Days</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-yellow-400">{timeLeft.hours}</span>
        <span className="text-xs text-gray-400">Hours</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-yellow-400">{timeLeft.minutes}</span>
        <span className="text-xs text-gray-400">Minutes</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-yellow-400">{timeLeft.seconds}</span>
        <span className="text-xs text-gray-400">Seconds</span>
      </div>
    </div>
  );
};

export default CountdownTimer;

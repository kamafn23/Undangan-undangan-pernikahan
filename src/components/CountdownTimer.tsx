import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export default function CountdownTimer() {
  // Target wedding date: October 10, 2026 08:00:00 AM
  const targetDate = new Date("2026-10-10T08:00:00").getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isCompleted: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (timeLeft.isCompleted) {
    return (
      <div className="text-center py-6">
        <p className="font-serif text-xl md:text-2xl text-wedding-rose font-semibold italic">
          Hari Bahagia Telah Tiba!
        </p>
      </div>
    );
  }

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center items-center space-x-3 md:space-x-6 py-4">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center w-18 h-20 md:w-24 md:h-24 glass-card border border-white/50 rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105"
        >
          <span className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-wedding-navy">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] md:text-xs tracking-widest uppercase font-semibold text-wedding-rose mt-1">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

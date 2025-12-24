import { useEffect, useState } from "react";

interface SpeedGaugeProps {
  speed: number;
  maxSpeed: number;
  isAnimating: boolean;
  label: string;
}

const SpeedGauge = ({
  speed,
  maxSpeed,
  isAnimating,
  label,
}: SpeedGaugeProps) => {
  const [displaySpeed, setDisplaySpeed] = useState(0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(speed / maxSpeed, 1);
  const strokeDashoffset = circumference - progress * circumference;

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setDisplaySpeed(Math.floor(Math.random() * maxSpeed * 0.8));
      }, 100);
      return () => clearInterval(interval);
    } else {
      setDisplaySpeed(speed);
    }
  }, [isAnimating, speed, maxSpeed]);

  return (
    <div className="relative flex flex-col items-center">
      <svg width="180" height="180" className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          className="opacity-30"
        />
        {/* Progress circle */}
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={
            isAnimating ? circumference * 0.3 : strokeDashoffset
          }
          className={`transition-all duration-300 ${
            isAnimating ? "animate-spin-slow" : ""
          }`}
          style={{
            filter: "drop-shadow(0 0 10px hsl(var(--neon-cyan) / 0.8))",
          }}
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--neon-cyan))" />
            <stop offset="100%" stopColor="hsl(var(--neon-pink))" />
          </linearGradient>
        </defs>
      </svg>

      {/* Speed display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-display text-4xl font-bold text-primary text-glow ${
            isAnimating ? "animate-number-tick" : ""
          }`}
        >
          {displaySpeed.toFixed(0)}
        </span>
        <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">
          Mbps
        </span>
      </div>

      {/* Label */}
      <span className="mt-4 text-sm font-medium text-muted-foreground uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

export default SpeedGauge;

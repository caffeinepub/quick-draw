interface TimerRingProps {
  timeLeft: number;
  totalTime: number;
}

export default function TimerRing({ timeLeft, totalTime }: TimerRingProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / totalTime;
  const dashOffset = circumference * (1 - progress);
  const isUrgent = timeLeft <= 10;
  const strokeColor = isUrgent ? "#E74C3C" : "#F47C20";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="100" height="100" className="-rotate-90" aria-hidden="true">
        <title>Timer</title>
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#E8F4F6"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="timer-ring-progress"
        />
      </svg>
      <span
        className="absolute text-2xl font-black"
        style={{ color: strokeColor }}
        aria-live="polite"
        aria-label={`${timeLeft} seconds remaining`}
      >
        {timeLeft}
      </span>
    </div>
  );
}

import Card from '../ui/Card';

export default function RiskWidget({ score, label, summary }) {
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (score / 100) * circumference;

  let ringColor = '#22c55e';
  if (score >= 70) ringColor = '#ef4444';
  else if (score >= 45) ringColor = '#f97316';

  return (
    <Card className="!p-3">
      <div className="flex items-center gap-4">
        <div className="relative h-24 w-24 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#334155"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={ringColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{score}</span>
            <span className="text-[10px] uppercase text-slate-400">/ 100</span>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-accent-light">
            Simulated AI Analysis
          </p>
          <h3 className="text-lg font-bold text-white truncate">{label}</h3>
          <p className="mt-1 text-xs text-slate-400 leading-snug">{summary}</p>
        </div>
      </div>
    </Card>
  );
}

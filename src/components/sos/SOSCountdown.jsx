import Modal from '../ui/Modal';
import Button from '../ui/Button';

export default function SOSCountdown({ active, secondsLeft, totalSeconds, onCancel }) {
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  return (
    <Modal open={active} title="Sending SOS Alert">
      <div className="flex flex-col items-center">
        <div
          className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-red-500 bg-red-500/10"
          role="timer"
          aria-live="assertive"
        >
          <span className="text-5xl font-bold text-red-400">{secondsLeft}</span>
          <svg
            className="absolute inset-0 -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-red-500/30"
            />
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray={`${progress * 2.89} 289`}
              className="text-red-500"
            />
          </svg>
        </div>
        <p className="mt-4 text-center text-slate-300">
          Alerting trusted contacts via WhatsApp…
        </p>
        <Button
          variant="outline"
          fullWidth
          className="mt-6 !border-red-500/50 !text-red-300"
          onClick={onCancel}
        >
          Cancel SOS
        </Button>
      </div>
    </Modal>
  );
}

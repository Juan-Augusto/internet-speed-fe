interface TestButtonProps {
  onClick: () => void;
  isRunning: boolean;
}

const TestButton = ({ onClick, isRunning }: TestButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={isRunning}
      className={`
        relative px-12 py-4 font-display font-semibold text-lg uppercase tracking-widest
        rounded-full border-2 border-primary
        transition-all duration-300 ease-out
        ${
          isRunning
            ? "bg-primary/20 text-primary cursor-not-allowed"
            : "bg-transparent text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95"
        }
        ${!isRunning && "animate-pulse-glow"}
      `}
      style={{
        boxShadow: isRunning
          ? "none"
          : "0 0 20px hsl(var(--neon-cyan) / 0.3), 0 0 40px hsl(var(--neon-cyan) / 0.1)",
      }}
    >
      {isRunning ? (
        <span className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          Testing...
        </span>
      ) : (
        "Start Test"
      )}
    </button>
  );
};

export default TestButton;

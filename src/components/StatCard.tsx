import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit: string;
  delay?: number;
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  unit,
  delay = 0,
}: StatCardProps) => {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/30 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          {label}
        </p>
        <p className="font-display text-xl font-bold text-foreground">
          {value} <span className="text-sm text-muted-foreground">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default StatCard;

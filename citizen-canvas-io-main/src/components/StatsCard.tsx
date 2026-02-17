import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: "primary" | "warning" | "info" | "success";
  className?: string;
}

const colorMap = {
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
};

const StatsCard = ({ title, value, icon: Icon, color, className }: StatsCardProps) => (
  <div className={cn("rounded-xl border bg-card p-6 shadow-card hover:shadow-card-hover transition-all duration-300", className)}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="mt-1 text-3xl font-bold text-card-foreground animate-count-up">{value}</p>
      </div>
      <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", colorMap[color])}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </div>
);

export default StatsCard;

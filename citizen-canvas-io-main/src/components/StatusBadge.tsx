import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  Pending: "bg-warning/15 text-warning border-warning/30",
  "In Progress": "bg-info/15 text-info border-info/30",
  Resolved: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
};

const StatusBadge = ({ status, className }: StatusBadgeProps) => (
  <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", statusStyles[status] || "bg-muted text-muted-foreground", className)}>
    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current animate-pulse-soft" />
    {status}
  </span>
);

export default StatusBadge;

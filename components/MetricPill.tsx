import clsx from "clsx";

interface MetricPillProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: "default" | "primary" | "secondary";
}

export function MetricPill({
  label,
  value,
  icon,
  className,
  variant = "default",
}: MetricPillProps) {
  const variantClasses = {
    default:
      "bg-neutral-800 border border-neutral-700 text-neutral-100",
    primary:
      "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-cyan-300",
    secondary:
      "bg-gradient-to-r from-pink-500/10 to-red-500/10 border border-pink-500/30 text-pink-300",
  };

  return (
    <div
      className={clsx(
        "flex items-center gap-3 px-4 py-3 rounded-lg backdrop-blur-sm",
        variantClasses[variant],
        className
      )}
    >
      {icon && <span className="text-xl">{icon}</span>}
      <div className="flex flex-col">
        <span className="text-sm font-medium opacity-70">{label}</span>
        <span className="text-lg font-bold">{value}</span>
      </div>
    </div>
  );
}

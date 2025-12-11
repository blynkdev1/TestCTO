import clsx from "clsx";

interface BlurOrbProps {
  color?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
}

export function BlurOrb({
  color = "primary",
  size = "md",
  className,
  style,
}: BlurOrbProps) {
  const colorClasses = {
    primary: "bg-cyan-500/40",
    secondary: "bg-pink-500/40",
    accent: "bg-amber-500/40",
  };

  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-64 h-64",
    lg: "w-96 h-96",
  };

  return (
    <div
      className={clsx(
        "blur-orb pointer-events-none",
        colorClasses[color],
        sizeClasses[size],
        className
      )}
      style={style}
      aria-hidden="true"
    />
  );
}

import clsx from "clsx";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  gradient?: "primary" | "secondary" | "accent" | "neon";
  size?: "sm" | "md" | "lg";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  gradient = "primary",
  size = "lg",
}: SectionHeadingProps) {
  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-6xl",
  };

  const gradientClasses = {
    primary: "gradient-primary",
    secondary: "gradient-secondary",
    accent: "gradient-accent",
    neon: "gradient-neon",
  };

  return (
    <div className={clsx("flex flex-col gap-4", className)}>
      <h2
        className={clsx(
          "font-bold leading-tight tracking-tight bg-clip-text text-transparent",
          gradientClasses[gradient],
          sizeClasses[size]
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-neutral-300 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

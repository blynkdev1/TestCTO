import clsx from "clsx";

interface SectionShellProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullHeight?: boolean;
}

export function SectionShell({
  children,
  className,
  id,
  fullHeight = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={clsx(
        "section-padding relative w-full",
        fullHeight && "min-h-screen",
        className
      )}
    >
      {children}
    </section>
  );
}

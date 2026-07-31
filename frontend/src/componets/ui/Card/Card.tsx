import clsx from "clsx";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export default function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-outline bg-surface p-6 shadow-sm",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

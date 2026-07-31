import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean;
};

export default function Input({
  error = false,
  className,
  ...props
}: InputProps) {
  return (
    <input
      className={clsx(
        "w-full rounded-lg border px-4 py-3 outline-none transition-colors",

        error ? "border-error" : "border-outline focus:border-primary",

        className,
      )}
      {...props}
    />
  );
}

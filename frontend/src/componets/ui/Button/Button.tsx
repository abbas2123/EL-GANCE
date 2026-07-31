import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
};

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  console.log("prop", props);
  return (
    <button
      className={clsx(
        "rounded-lg px-6 py-3 font-medium transition-all duration-200",
        {
          "bg-primary text-white hover:opacity-90": variant === "primary",

          "bg-secondary text-white hover:opacity-90": variant === "secondary",

          "border border-outline bg-transparent hover:bg-surface":
            variant === "outline",
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

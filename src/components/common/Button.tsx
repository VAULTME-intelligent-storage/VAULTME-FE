import { ButtonHTMLAttributes, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95";

const variantMap: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-sm hover:bg-primary-dark focus-visible:outline-primary/40",
  secondary: "bg-secondary text-white shadow-sm hover:bg-secondary-dark focus-visible:outline-secondary/40",
  outline:
    "border border-gray-300 bg-white text-gray-800 hover:border-primary hover:text-primary focus-visible:outline-primary/40",
  ghost: "text-gray-700 hover:text-primary focus-visible:outline-primary/40",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", fullWidth, className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(baseClasses, variantMap[variant], fullWidth ? "w-full" : "", className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;

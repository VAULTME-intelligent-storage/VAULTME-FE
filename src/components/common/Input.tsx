import { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, helperText, className = "", ...props }, ref) => {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
      {label}
      <input
        ref={ref}
        className={`rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-normal text-gray-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 ${className}`.trim()}
        {...props}
      />
      {helperText && <span className="text-xs font-normal text-gray-500">{helperText}</span>}
    </label>
  );
});

Input.displayName = "Input";

export default Input;

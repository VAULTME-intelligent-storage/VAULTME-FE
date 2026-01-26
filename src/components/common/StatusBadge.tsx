interface StatusBadgeProps {
  label: string;
  variant?: "success" | "warning" | "info" | "danger" | "neutral";
}

const variantClasses: Record<NonNullable<StatusBadgeProps["variant"]>, string> = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-600",
  warning: "border-amber-200 bg-amber-50 text-amber-600",
  info: "border-sky-200 bg-sky-50 text-sky-600",
  danger: "border-rose-200 bg-rose-50 text-rose-600",
  neutral: "border-slate-200 bg-slate-100 text-slate-600",
};

const StatusBadge = ({ label, variant = "neutral" }: StatusBadgeProps) => {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${variantClasses[variant]}`}>
      {label}
    </span>
  );
};

export default StatusBadge;

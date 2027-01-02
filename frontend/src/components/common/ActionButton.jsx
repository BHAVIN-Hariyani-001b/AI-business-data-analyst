const sizeClasses = {
  compact: "h-9 px-3 text-xs",
  default: "h-9 px-4 text-sm",
  tall: "min-h-10 px-4 text-sm",
};

const variantClasses = {
  neutral:
    "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-indigo-500",
  blue:
    "border border-blue-200 bg-white text-blue-600 hover:bg-blue-50 focus-visible:outline-blue-500",
  rose:
    "border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 focus-visible:outline-rose-500",
  primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:outline-indigo-600",
  destructive: "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

const ActionButton = ({
  children,
  className = "",
  size = "default",
  variant = "neutral",
  ...props
}) => (
  <button
    className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:pointer-events-none disabled:opacity-50 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default ActionButton;

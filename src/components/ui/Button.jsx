import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Button = ({ children, variant = "primary", className, ...props }) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/20",
        secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700",
        danger: "bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20",
        ghost: "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;

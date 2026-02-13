import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Card = ({ children, className }) => {
    return (
        <div className={cn(
            "bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4 shadow-xl",
            className
        )}>
            {children}
        </div>
    );
};

export default Card;

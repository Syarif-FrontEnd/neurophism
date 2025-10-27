import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className, children, ...props }, ref) => {
    const baseStyles =
      "relative px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 active:scale-95 overflow-hidden";

    const variantStyles = {
      primary: "bg-gradient-to-b from-blue-400 to-blue-600",
      secondary: "bg-gradient-to-b from-orange-400 to-orange-600",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      >
        <span className="absolute inset-0 bg-linear-to-b from-white/60 to-transparent rounded-full pointer-events-none" />

        <span className="relative flex items-center justify-center gap-2">
          {children}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";

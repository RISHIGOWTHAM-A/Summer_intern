import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-xl border border-void-line bg-void-deep px-4 text-ink placeholder:text-ink-faint",
        "focus:border-nebula focus:outline-none focus:ring-2 focus:ring-nebula/30 transition-colors",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

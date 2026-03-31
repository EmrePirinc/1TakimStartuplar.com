import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

const buttonVariants = {
  default:
    "bg-brand text-brand-foreground shadow-md shadow-brand/10 hover:shadow-lg hover:shadow-brand/15 hover:-translate-y-px active:translate-y-0",
  accent:
    "bg-accent text-accent-foreground shadow-md shadow-accent/10 hover:shadow-lg hover:shadow-accent/15 hover:-translate-y-px active:translate-y-0",
  destructive:
    "bg-destructive text-destructive-foreground shadow-md shadow-destructive/10 hover:shadow-lg hover:shadow-destructive/15",
  outline:
    "border border-border bg-background text-foreground hover:border-accent/40 hover:bg-accent/5 hover:shadow-md hover:shadow-accent/5 hover:-translate-y-px",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
  link: "text-accent underline-offset-4 hover:underline",
} as const;

const buttonSizes = {
  default: "h-10 px-5 py-2 text-sm",
  sm: "h-9 px-4 text-[13px]",
  lg: "h-12 px-8 text-sm",
  xl: "h-14 px-10 text-base",
  icon: "h-10 w-10",
} as const;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          buttonVariants[variant],
          buttonSizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

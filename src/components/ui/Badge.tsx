import { type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-primary)] text-[var(--color-primary-fg)]",
        secondary: "bg-[var(--color-secondary)] text-[var(--color-secondary-fg)]",
        destructive: "bg-[var(--color-destructive)] text-[var(--color-destructive-fg)]",
        success: "bg-[var(--color-success)] text-[var(--color-success-fg)]",
        warning: "bg-[var(--color-warning)] text-[var(--color-warning-fg)]",
        outline: "border border-[var(--color-border)] text-[var(--color-fg)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

import React from "react";
import { cn } from "@/lib/utils";
import type { ContainerProps } from "@/lib/types";

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full",
};

/**
 * `Container` centers content horizontally with a configurable max-width.
 * Use it as a consistent wrapper around page sections.
 */
export function Container({
  children,
  size = "2xl",
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}

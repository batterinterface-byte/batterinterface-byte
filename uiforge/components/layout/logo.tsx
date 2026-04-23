"use client";

import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

const textSizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
};

export function Logo({ size = "md", showText = true, className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("text-blue-600 dark:text-blue-400", sizeStyles[size])}>
        <Layers className="h-full w-full" />
      </div>
      {showText && (
        <span className={cn("font-bold text-gray-900 dark:text-white", textSizes[size])}>
          UIForge
        </span>
      )}
    </div>
  );
}
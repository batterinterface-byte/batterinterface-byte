import * as React from "react";
import { cn } from "@/lib/utils";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ href, className, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn("transition-colors hover:text-blue-600", className)}
        {...props}
      >
        {children}
      </a>
    );
  }
);
Link.displayName = "Link";
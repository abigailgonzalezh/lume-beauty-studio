import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        "mx-auto w-full min-w-0 max-w-7xl",
        "px-4 sm:px-6 md:px-8 lg:px-12",
        className
      )}
    >
      {children}
    </div>
  );
}

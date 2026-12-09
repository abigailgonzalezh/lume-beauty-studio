import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "outline"
  | "secondary";

type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type NativeButtonProps = SharedProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof SharedProps
  > & {
    href?: never;
  };

type LinkButtonProps = SharedProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof SharedProps | "href"
  > & {
    href: string;
  };

type ButtonProps =
  | NativeButtonProps
  | LinkButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground border-primary hover:bg-primary/85",
  outline:
    "border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground",
  secondary:
    "bg-secondary text-foreground border-secondary hover:bg-secondary/70",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[10px]",
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-sm",
};

function getButtonStyles({
  variant = "primary",
  size = "md",
  className,
}: SharedProps): string {
  return cn(
    "inline-flex items-center justify-center gap-2",
    "border font-body font-semibold uppercase tracking-widest",
    "transition-colors duration-300",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );
}

export function Button(
  props: LinkButtonProps
): React.JSX.Element;

export function Button(
  props: NativeButtonProps
): React.JSX.Element;

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant,
      size,
      className,
      ...anchorProps
    } = props;

    return (
      <a
        {...anchorProps}
        className={getButtonStyles({
          variant,
          size,
          className,
        })}
      />
    );
  }

  const {
    variant,
    size,
    className,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      type={type}
      className={getButtonStyles({
        variant,
        size,
        className,
      })}
    />
  );
}

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-blue text-white hover:bg-brand-green focus-visible:outline-brand-green",
  secondary:
    "border border-brand-blue bg-white text-brand-blue hover:border-brand-green hover:text-brand-green focus-visible:outline-brand-green",
  ghost:
    "text-brand-blue hover:text-brand-green focus-visible:outline-brand-green",
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 font-heading text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

type SharedButtonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonLinkProps = SharedButtonProps & {
  href: string;
};

type ButtonActionProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
  };

export function Button(props: ButtonLinkProps | ButtonActionProps) {
  const { children, className, variant = "primary" } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  if ("href" in props && props.href) {
    return (
      <Link className={classes} href={props.href}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonActionProps;

  return (
    <button
      className={classes}
      type={buttonProps.type}
      disabled={buttonProps.disabled}
      onClick={buttonProps.onClick}
    >
      {children}
    </button>
  );
}

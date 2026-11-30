import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";
type Size    = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  arrow?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 border border-navy-900 hover:border-navy-800",
  secondary:
    "bg-transparent text-navy-900 border border-navy-900 hover:bg-gold-500 hover:border-gold-500 hover:text-navy-950",
  ghost:
    "bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10",
  gold:
    "bg-gold-500 text-navy-900 border border-gold-500 hover:bg-gold-400 hover:border-gold-400",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-5 py-2.5 text-xs tracking-widest",
  md: "px-7 py-3.5 text-xs tracking-widest",
  lg: "px-9 py-4 text-sm tracking-widest",
};

const ButtonInner = ({
  children,
  arrow,
}: {
  children: React.ReactNode;
  arrow?: boolean;
}) => (
  <>
    <span className="relative">{children}</span>
    {arrow && (
      <svg
        className="ml-2 w-3 h-3 inline-block transition-transform duration-200 group-hover:translate-x-1"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M1 6h10M7 2l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )}
  </>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external,
      arrow,
      children,
      className = "",
      ...props
    },
    ref,
  ) => {
    const base =
      "group inline-flex items-center font-sans font-semibold uppercase tracking-widest transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:outline-none cursor-pointer";

    const classes = [base, variantClasses[variant], sizeClasses[size], className]
      .filter(Boolean)
      .join(" ");

    if (href) {
      if (external) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
            <ButtonInner arrow={arrow}>{children}</ButtonInner>
          </a>
        );
      }
      return (
        <Link href={href} className={classes}>
          <ButtonInner arrow={arrow}>{children}</ButtonInner>
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        <ButtonInner arrow={arrow}>{children}</ButtonInner>
      </button>
    );
  },
);

Button.displayName = "Button";

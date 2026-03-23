import { Link } from "react-router-dom";

function Button({
  variant = "primary",
  children,
  className = "",
  to,
  href,
  ...props
}) {
  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5",
    secondary:
      "bg-secondary/10 text-secondary border border-secondary/40 hover:bg-secondary/20 hover:-translate-y-0.5",
    ghost:
      "bg-white/5 text-text border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5",
  };

  const content = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link className={`${base} ${variants[variant]} ${className}`} to={to} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={`${base} ${variants[variant]} ${className}`} href={href} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}

export default Button;


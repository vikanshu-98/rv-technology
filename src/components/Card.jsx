function Card({ children, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-card/80 backdrop-blur-xl shadow-lg shadow-black/40 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-60" />
      <div className="relative z-10 p-5 md:p-6 lg:p-7">{children}</div>
    </div>
  );
}

export default Card;


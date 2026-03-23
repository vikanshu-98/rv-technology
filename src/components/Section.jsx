function Section({ eyebrow, title, subtitle, children }) {
  return (
    <section className="space-y-6 md:space-y-8">
      {(eyebrow || title || subtitle) && (
        <header className="space-y-2">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-sm md:text-base text-gray-400 max-w-2xl">
              {subtitle}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

export default Section;


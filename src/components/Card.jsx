/**
 * Card UI básico (Tailwind)
 * - Mejora visual: borde, sombras suaves, hover
 * - Header opcional con icono y subtítulo
 */
function Card({ title, subtitle, icon, children, className = "" }) {
  return (
    <section
      className={
        "bg-white/90 backdrop-blur rounded-2xl border border-slate-200 " +
        "shadow-sm hover:shadow-md transition-shadow duration-200 " +
        "p-6 " +
        className
      }
    >
      {(title || subtitle || icon) && (
        <header className="mb-4 flex items-start gap-3">
          {icon && (
            <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              {icon}
            </div>
          )}
          <div className="min-w-0">
            {title && (
              <h3 className="text-lg font-semibold text-slate-900 leading-tight">
                {title}
              </h3>
            )}
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
        </header>
      )}

      <div className="text-slate-900">{children}</div>
    </section>
  );
}

export default Card;

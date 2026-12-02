
function PortfolioSection({ title, children }) {
  if (!children) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-7 w-1 rounded-full bg-teal-500" />

        <h2 className="text-2xl font-bold tracking-tight text-slate-800">
          {title}
        </h2>
      </div>

      <div className="pl-4">
        {children}
      </div>
    </section>
  );
}

export default PortfolioSection;

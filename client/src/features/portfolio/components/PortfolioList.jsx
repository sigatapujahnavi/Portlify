//Portlify/client/src/features/portfolio/components/PortfolioList.jsx
function formatLabel(value) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatValue(value) {
  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (typeof value === "object" && value !== null) {
    return Object.values(value).filter(Boolean).join(", ");
  }

  return String(value);
}

function PortfolioList({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        if (!item || typeof item !== "object") {
          return (
            <p key={index} className="text-portlify-muted">
              {String(item)}
            </p>
          );
        }

        return (
          <article
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-teal-200 hover:shadow-md"
          >
            <div className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
              {Object.entries(item).map(([key, value]) => {
                if (
                  value === null ||
                  value === undefined ||
                  value === "" ||
                  (Array.isArray(value) && value.length === 0)
                ) {
                  return null;
                }

                return (
                  <div key={key} className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                      {formatLabel(key)}
                    </p>

                    <p className="mt-1 break-words text-sm leading-6 text-slate-600">
                      {formatValue(value)}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default PortfolioList;

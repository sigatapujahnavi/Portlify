//Portlify/client/src/features/templates/components/MinimalPortfolioList.jsx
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

function MinimalPortfolioList({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <div className="divide-y divide-slate-200">
      {items.map((item, index) => {
        if (!item || typeof item !== "object") {
          return (
            <p
              key={index}
              className="py-4 text-sm leading-7 text-slate-600"
            >
              {String(item)}
            </p>
          );
        }

        return (
          <article key={index} className="py-6 first:pt-0 last:pb-0">
            <div className="space-y-4">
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
                  <div key={key}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {formatLabel(key)}
                    </p>

                    <p className="mt-1 break-words text-sm leading-7 text-slate-700">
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

export default MinimalPortfolioList;

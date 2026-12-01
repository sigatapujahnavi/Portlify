import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPortfolioById } from "../../../services/portfolio.api";

function PortfolioPreviewPage() {
  const { portfolioId } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await getPortfolioById(portfolioId);
        setPortfolio(response.data);
      } catch (error) {
        setError(error.message || "Failed to load portfolio.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [portfolioId]);

  if (loading) {
    return <p className="p-6">Loading portfolio...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!portfolio) return null;

  const data = portfolio.portfolio_data;
  const personal = data.personal_details || {};

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <section>
        <h1 className="text-3xl font-bold text-portlify-text">
          {personal.full_name || portfolio.title}
        </h1>

        {personal.email && (
          <p className="mt-2 text-portlify-muted">{personal.email}</p>
        )}

        {personal.phone && (
          <p className="text-portlify-muted">{personal.phone}</p>
        )}
      </section>

      {data.professional_summary && (
        <section>
          <h2 className="text-xl font-semibold">Professional Summary</h2>
          <p className="mt-3 text-portlify-muted">
            {data.professional_summary}
          </p>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold">Portfolio Information</h2>
        <p className="mt-2 text-sm text-portlify-muted">
          Template: {portfolio.template_key}
        </p>
      </section>
    </div>
  );
}

export default PortfolioPreviewPage;
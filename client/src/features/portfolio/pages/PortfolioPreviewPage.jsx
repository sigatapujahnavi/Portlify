
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPortfolioById } from "../../../services/portfolio.api";
import PortfolioTemplateRenderer from "../../../../src/features/portfolio/components/PortfolioTemplateRenderer";

function PortfolioPreviewPage() {
  const { portfolioId } = useParams();

  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        setError("");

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
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm font-medium text-slate-500">
          Loading portfolio...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!portfolio) return null;

  return <PortfolioTemplateRenderer portfolio={portfolio} />;
}

export default PortfolioPreviewPage;

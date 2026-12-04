//Portlify/client/src/features/portfolio/pages/PortfolioPreviewPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPortfolioById } from "../../../services/portfolio.api";
import PortfolioTemplateRenderer from "../components/PortfolioTemplateRenderer";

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

  if (loading) return <p>Loading portfolio...</p>;

  if (error) return <p className="text-red-500">{error}</p>;

  if (!portfolio) return null;

  return <PortfolioTemplateRenderer portfolio={portfolio} />;
}

export default PortfolioPreviewPage;

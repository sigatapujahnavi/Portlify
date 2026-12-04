//Portlify/client/src/features/portfolio/pages/MyPortfoliosPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMyPortfolios,
  deletePortfolio,
  downloadPortfolio
} from "../../../services/portfolio.api";


function MyPortfoliosPage() {
  const navigate = useNavigate();

  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const response = await getMyPortfolios();
        setPortfolios(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        setError(error.message || "Failed to load portfolios.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();
  }, []);

  const handleDelete = async (portfolioId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this portfolio? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(portfolioId);
      setError("");

      await deletePortfolio(portfolioId);

      setPortfolios((previous) =>
        previous.filter((portfolio) => portfolio.id !== portfolioId)
      );
    } catch (error) {
      setError(error.message || "Failed to delete portfolio.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = async (portfolio) => {
  try {
    setError("");

    const response = await downloadPortfolio(portfolio.id);

    const url = window.URL.createObjectURL(response.blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `portlify-${portfolio.id}.zip`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);
  } catch (error) {
    setError(error.message || "Failed to download portfolio.");
  }
};

  if (loading) return <p>Loading portfolios...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-portlify-text">
          My Portfolios
        </h2>
        <p className="mt-2 text-portlify-muted">
          View and manage your generated portfolios.
        </p>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {portfolios.length === 0 ? (
        <p className="text-portlify-muted">
          You haven't created any portfolios yet.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {portfolios.map((portfolio, index) => (
            <div
              key={portfolio.id || index}
              className="rounded-xl border border-portlify-border bg-white p-5"
            >
              <h3 className="font-semibold text-portlify-text">
                {portfolio.template_key || "Modern"} Portfolio
              </h3>

              <p className="mt-2 text-sm text-portlify-muted">
                Created:{" "}
                {portfolio.created_at
                  ? new Date(portfolio.created_at).toLocaleDateString()
                  : "N/A"}
              </p>

              <div className="mt-4 flex gap-3">

                <button
                  onClick={() => handleDownload(portfolio)}
                    className="rounded-lg border border-cyan-200 px-4 py-2 text-sm font-medium text-cyan-700 hover:bg-cyan-50"
                >
                  Download ZIP
                </button>
                
                <button
                  onClick={() =>
                    navigate(`/dashboard/portfolio/${portfolio.id}`)
                  }
                  className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
                >
                  View Portfolio
                </button>

                <button
                    onClick={() =>
                        navigate(`/templates?portfolioId=${portfolio.id}`)
                    }
                    className="rounded-lg border border-teal-200 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-50"
                >
                    Edit Template
                </button>

                <button
                  onClick={() => handleDelete(portfolio.id)}
                  disabled={deletingId === portfolio.id}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  {deletingId === portfolio.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPortfoliosPage;

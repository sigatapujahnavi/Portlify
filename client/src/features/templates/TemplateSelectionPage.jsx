import { useState } from "react";
import {useNavigate} from "react-router-dom";
import { generatePortfolio } from "../../../src/services/portfolio.api";
import Button from "../../components/ui/Button";

function TemplateSelectionPage() {
  const navigate = useNavigate();
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    try {
      setGenerating(true);
      setError("");

      const response = await generatePortfolio("modern");
      navigate(`/dashboard/portfolio/${response.data.id}`);
    } catch (error) {
      setError(error.message || "Failed to generate portfolio.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-portlify-text">
          Choose Your Template
        </h2>
        <p className="mt-2 text-portlify-muted">
          Select a design for your professional portfolio.
        </p>
      </div>

      <div className="max-w-sm rounded-2xl border border-portlify-border bg-white p-6">
        <h3 className="text-lg font-semibold text-portlify-text">
          Modern
        </h3>

        <p className="mt-2 text-sm text-portlify-muted">
          A clean and professional portfolio design.
        </p>

        <Button
          onClick={handleGenerate}
          disabled={generating}
          className="mt-5"
        >
          {generating ? "Generating..." : "Generate Portfolio"}
        </Button>

        {error && (
          <p className="mt-3 text-sm text-red-500">{error}</p>
        )}
      </div>
    </div>
  );
}

export default TemplateSelectionPage;
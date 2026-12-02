
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generatePortfolio } from "../../../src/services/portfolio.api";
import Button from "../../components/ui/Button";
import templates from "./templateConfig";

function TemplateSelectionPage() {
  const navigate = useNavigate();
  const [generatingTemplate, setGeneratingTemplate] = useState(null);
  const [error, setError] = useState("");

  const handleGenerate = async (templateKey) => {
    try {
      setGeneratingTemplate(templateKey);
      setError("");

      const response = await generatePortfolio(templateKey);
      navigate(`/dashboard/portfolio/${response.data.id}`);
    } catch (error) {
      setError(error.message || "Failed to generate portfolio.");
    } finally {
      setGeneratingTemplate(null);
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

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <div
            key={template.key}
            className="rounded-2xl border border-portlify-border bg-white p-6"
          >
            <h3 className="text-lg font-semibold text-portlify-text">
              {template.name}
            </h3>

            <p className="mt-2 text-sm text-portlify-muted">
              {template.description}
            </p>

            <Button
              onClick={() => handleGenerate(template.key)}
              disabled={generatingTemplate !== null}
              className="mt-5"
            >
              {generatingTemplate === template.key
                ? "Generating..."
                : "Generate Portfolio"}
            </Button>
          </div>
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export default TemplateSelectionPage;


import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  generatePortfolio,
  updatePortfolio,
} from "../../services/portfolio.api";

import { getTemplates } from "../../services/template.api";
import Button from "../../components/ui/Button";

function TemplateSelectionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const portfolioId = searchParams.get("portfolioId");
  const isEditMode = Boolean(portfolioId);

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [processing, setProcessing] = useState(false);
  const [loadingTemplates, setLoadingTemplates] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoadingTemplates(true);
        setError("");

        const response = await getTemplates();

        setTemplates(response.data || []);
      } catch (error) {
        setError(error.message || "Failed to load templates.");
      } finally {
        setLoadingTemplates(false);
      }
    };

    fetchTemplates();
  }, []);

  const handleSubmit = async () => {
    try {
      setProcessing(true);
      setError("");

      let response;

      if (isEditMode) {
        response = await updatePortfolio(portfolioId, {
          template_key: selectedTemplate,
        });
      } else {
        response = await generatePortfolio(selectedTemplate);
      }

      navigate(`/dashboard/portfolio/${response.data.id}`);
    } catch (error) {
      setError(error.message || "Failed to process portfolio.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-portlify-text">
          {isEditMode ? "Edit Portfolio Template" : "Choose Your Template"}
        </h2>

        <p className="mt-2 text-portlify-muted">
          Select a design for your professional portfolio.
        </p>
      </div>

      {loadingTemplates ? (
        <p className="text-portlify-muted">
          Loading templates...
        </p>
      ) : templates.length === 0 ? (
        <p className="text-portlify-muted">
          No templates are currently available.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <div
              key={template.key}
              onClick={() => setSelectedTemplate(template.key)}
              className={`cursor-pointer rounded-2xl border bg-white p-6 transition ${
                selectedTemplate === template.key
                  ? "border-teal-500 ring-2 ring-teal-100"
                  : "border-portlify-border hover:border-teal-300"
              }`}
            >
              <h3 className="text-lg font-semibold text-portlify-text">
                {template.name}
              </h3>

              <p className="mt-2 text-sm text-portlify-muted">
                {template.description}
              </p>

              <p className="mt-4 text-sm font-medium text-teal-700">
                {selectedTemplate === template.key
                  ? "Selected"
                  : "Select Template"}
              </p>
            </div>
          ))}
        </div>
      )}

      <div>
        <Button
          onClick={handleSubmit}
          disabled={
            processing ||
            loadingTemplates ||
            templates.length === 0 ||
            !templates.some((template) => template.key === selectedTemplate)
          }
        >
          {processing
            ? "Please wait..."
            : isEditMode
              ? "Update Portfolio"
              : "Generate Portfolio"}
        </Button>
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export default TemplateSelectionPage;

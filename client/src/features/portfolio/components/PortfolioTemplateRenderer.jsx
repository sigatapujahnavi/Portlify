import templateRegistry from "../templates/templateRegistry";

function PortfolioTemplateRenderer({ portfolio }) {
  const templateKey = portfolio?.template_key || "modern";

  const SelectedTemplate =
    templateRegistry[templateKey] || templateRegistry.modern;

  return <SelectedTemplate portfolio={portfolio} />;
}

export default PortfolioTemplateRenderer;
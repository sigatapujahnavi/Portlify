//Portlify/client/src/features/portfolio/components/PortfolioTemplateRenderer.jsx
import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "../../templates/components/MinimalTemplate";
import CreativeTemplate from "../../templates/components/CreativeTemplate";

function PortfolioTemplateRenderer({ portfolio }) {
  const templateKey = portfolio?.template_key || "modern";

  switch (templateKey) {
    case "modern":
      return <ModernTemplate portfolio={portfolio} />;

    case "minimal":
      return <MinimalTemplate portfolio={portfolio} />;

    case "creative":
      return <CreativeTemplate portfolio={portfolio} />;

    default:
      return <ModernTemplate portfolio={portfolio} />;
  }
}

export default PortfolioTemplateRenderer;
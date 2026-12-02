import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "./MinimalTemplate";

function PortfolioTemplateRenderer({ portfolio }) {
  const templateKey = portfolio?.template_key || "modern";

  switch (templateKey) {
    case "modern":
      return <ModernTemplate portfolio={portfolio} />;

    case "minimal":
      return <MinimalTemplate portfolio={portfolio} />;

    case "creative":
      return <div>Creative template coming soon.</div>;

    default:
      return <ModernTemplate portfolio={portfolio} />;
  }
}

export default PortfolioTemplateRenderer;
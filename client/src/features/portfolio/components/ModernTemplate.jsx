//Portlify/client/src/features/portfolio/components/ModernTemplate.jsx
import PortfolioSection from "../../portfolio/components/PortfolioSection";
import PortfolioList from "../../portfolio/components/PortfolioList";

const formatExternalUrl = (url) => {
  if (!url || typeof url !== "string") return null;

  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};

function ModernTemplate({ portfolio }) {
  const data = portfolio?.portfolio_data || {};
  const personal = data.personal_details || {};
  const skills = data.skills || {};

  const location =
    typeof personal.location === "string"
      ? personal.location
      : personal.location && typeof personal.location === "object"
        ? [
            personal.location.city,
            personal.location.state,
            personal.location.country,
          ]
            .filter(Boolean)
            .join(", ")
        : "";

  const socialLinks = Array.isArray(personal.social_links)
    ? personal.social_links.filter((link) => link?.url)
    : [];

  const sections = [
    { key: "education", title: "Education" },
    { key: "work_experience", title: "Work Experience" },
    { key: "internships", title: "Internships" },
    { key: "projects", title: "Projects" },
    { key: "certifications", title: "Certifications" },
    { key: "achievements", title: "Achievements" },
    { key: "volunteering", title: "Volunteering" },
    { key: "publications", title: "Publications" },
    { key: "languages", title: "Languages" },
    { key: "awards", title: "Awards" },
    { key: "custom_sections", title: "Additional Information" },
  ];

  const hasCategorizedSkills =
    !Array.isArray(skills) &&
    Object.values(skills).some(
      (value) => Array.isArray(value) && value.length > 0
    );

  const professionalSummary =
    data.professional_summary || personal.professional_summary;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="overflow-hidden rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-6 shadow-sm sm:p-10">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                Welcome to my portfolio
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
                {personal.full_name || portfolio.title}
              </h1>

              {(personal.profile_title || personal.title) && (
                <p className="mt-3 max-w-3xl text-base font-medium leading-7 text-teal-700 sm:text-lg">
                  {personal.profile_title || personal.title}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              {personal.email && (
                <span className="rounded-full border border-teal-100 bg-white px-4 py-2">
                  {personal.email}
                </span>
              )}

              {personal.phone && (
                <span className="rounded-full border border-teal-100 bg-white px-4 py-2">
                  {personal.phone}
                </span>
              )}

              {location && (
                <span className="rounded-full border border-teal-100 bg-white px-4 py-2">
                  {location}
                </span>
              )}
            </div>

            {(socialLinks.length > 0 || personal.personal_website) && (
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link, index) => {
                  const url = formatExternalUrl(link.url);

                  if (!url) return null;

                  return (
                    <a
                      key={`${link.platform}-${index}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-teal-200 bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:border-teal-400 hover:bg-teal-50"
                    >
                      {link.platform}
                    </a>
                  );
                })}

                {personal.personal_website && (
                  <a
                    href={formatExternalUrl(personal.personal_website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-teal-200 bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:border-teal-400 hover:bg-teal-50"
                  >
                    Personal Website
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {professionalSummary && (
          <PortfolioSection title="Professional Summary">
            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              {professionalSummary}
            </p>
          </PortfolioSection>
        )}

        {Array.isArray(skills) && skills.length > 0 && (
          <PortfolioSection title="Skills">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 px-4 py-2 text-sm font-medium text-teal-800 shadow-sm"
                >
                  {typeof skill === "string"
                    ? skill
                    : JSON.stringify(skill)}
                </span>
              ))}
            </div>
          </PortfolioSection>
        )}

        {hasCategorizedSkills && (
          <PortfolioSection title="Skills">
            <div className="space-y-6">
              {Object.entries(skills).map(([category, values]) => {
                if (!Array.isArray(values) || values.length === 0) {
                  return null;
                }

                return (
                  <div key={category}>
                    <h3 className="mb-3 text-sm font-semibold capitalize tracking-wide text-slate-700">
                      {category.replace(/_/g, " ")}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {values.map((skill, index) => (
                        <span
                          key={`${category}-${index}`}
                          className="rounded-full border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 px-4 py-2 text-sm font-medium text-teal-800 shadow-sm transition hover:border-teal-300"
                        >
                          {typeof skill === "string"
                            ? skill
                            : JSON.stringify(skill)}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </PortfolioSection>
        )}

        {sections.map(({ key, title }) => {
          const items = data[key];

          if (!Array.isArray(items) || items.length === 0) {
            return null;
          }

          return (
            <PortfolioSection key={key} title={title}>
              <PortfolioList items={items} />
            </PortfolioSection>
          );
        })}

        <footer className="border-t border-slate-200 py-6 text-center">
          <p className="text-sm text-slate-500">
            {personal.full_name || portfolio.title}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Portfolio created with Portlify
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ModernTemplate;

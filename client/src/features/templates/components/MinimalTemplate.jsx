//Portlify/client/src/features/templates/components/MinimalTemplate.jsx
import PortfolioSection from "../../portfolio/components/PortfolioSection";
import MinimalPortfolioList from "./MinimalPortfolioList";

function formatUrl(url) {
  if (!url) return "";

  return url.startsWith("http") ? url : `https://${url}`;
}

function MinimalTemplate({ portfolio }) {
  const data = portfolio?.portfolio_data || {};
  const personal = data.personal_details || {};

  const name =
    personal.full_name ||
    portfolio?.title ||
    "My Portfolio";

  const title =
    personal.profile_title ||
    personal.title ||
    personal.designation ||
    "";

  const email = personal.email || "";
  const phone = personal.phone || "";

  const location =
    typeof personal.location === "string"
      ? personal.location
      : [
          personal.location?.city,
          personal.location?.state,
          personal.location?.country,
        ]
          .filter(Boolean)
          .join(", ") ||
        personal.location?.address ||
        "";

  const socialLinks = [
    ...(Array.isArray(personal.social_links)
      ? personal.social_links.map((link) => ({
          label: link.platform,
          url: link.url,
        }))
      : []),

    personal.personal_website && {
      label: "Personal Website",
      url: personal.personal_website,
    },
  ].filter((link) => link?.url);

  const summary =
    personal.professional_summary ||
    data.professional_summary ||
    "";

  const skills = data.skills || {};

  const skillOrder = [
  "technical",
  "professional",
  "industry_specific",
  "tools",
  "soft",
  "other",
];

const skillCategories = skillOrder
  .filter(
    (category) =>
      Array.isArray(skills[category]) &&
      skills[category].length > 0
  )
  .map((category) => ({
    category,
    skills: skills[category],
  }));
  const sections = [
    { key: "education", title: "Education" },
    { key: "work_experience", title: "Experience" },
    { key: "internships", title: "Internships" },
    { key: "projects", title: "Projects" },
    { key: "certifications", title: "Certifications" },
    { key: "achievements", title: "Achievements" },
    { key: "volunteering", title: "Volunteering" },
    { key: "publications", title: "Publications" },
    { key: "awards", title: "Awards" },
    { key: "languages", title: "Languages" },
    { key: "custom_sections", title: "Additional Information" },
  ];

  return (
    <main className="min-h-screen bg-white px-6 py-12 text-slate-800 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-slate-200 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Portfolio
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {name}
          </h1>

          {title && (
            <p className="mt-3 text-base leading-7 text-slate-600">
              {title}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
            {email && <span>{email}</span>}
            {phone && <span>{phone}</span>}
            {location && <span>{location}</span>}
          </div>

          {socialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-5">
              {socialLinks.map((link, index) => (
                <a
                  key={`${link.label}-${index}`}
                  href={formatUrl(link.url)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-teal-700 hover:text-teal-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </header>

        {summary && (
          <PortfolioSection title="About">
            <p className="max-w-3xl text-sm leading-8 text-slate-600">
              {summary}
            </p>
          </PortfolioSection>
        )}

        {skillCategories.length > 0 && (
          <PortfolioSection title="Skills">
            <MinimalPortfolioList items={skillCategories} />
          </PortfolioSection>
        )}

        {sections.map(({ key, title }) => (
          <PortfolioSection key={key} title={title}>
            <MinimalPortfolioList items={data[key]} />
          </PortfolioSection>
        ))}
      </div>
    </main>
  );
}

export default MinimalTemplate;
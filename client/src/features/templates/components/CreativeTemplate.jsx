//Portlify/client/src/features/templates/components/CreativeTemplate.jsx
import MinimalPortfolioList from "./MinimalPortfolioList";

function formatUrl(url) {
  if (!url) return "";
  return url.startsWith("http") ? url : `https://${url}`;
}

function CreativeTemplate({ portfolio }) {
  const data = portfolio?.portfolio_data || {};
  const personal = data.personal_details || {};

  const name = personal.full_name || portfolio?.title || "My Portfolio";
  const title = personal.profile_title || "";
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
          .join(", ");

  const summary =
    personal.professional_summary ||
    data.professional_summary ||
    "";

  const socialLinks = [
    ...(personal.social_links || []).map((link) => ({
      label: link.platform,
      url: link.url,
    })),
    personal.personal_website && {
      label: "Personal Website",
      url: personal.personal_website,
    },
  ].filter((link) => link?.url);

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
        Array.isArray(data.skills?.[category]) &&
        data.skills[category].length > 0
    )
    .map((category) => ({
      category,
      skills: data.skills[category],
    }));

  const sections = [
    { key: "work_experience", title: "Experience", color: "teal" },
    { key: "projects", title: "Featured Projects", color: "cyan" },
    { key: "education", title: "Education", color: "violet" },
    { key: "internships", title: "Internships", color: "teal" },
    { key: "certifications", title: "Certifications", color: "cyan" },
    { key: "achievements", title: "Achievements", color: "violet" },
    { key: "publications", title: "Publications", color: "teal" },
    { key: "volunteering", title: "Volunteering", color: "cyan" },
    { key: "awards", title: "Awards", color: "violet" },
    { key: "languages", title: "Languages", color: "teal" },
    { key: "custom_sections", title: "More About Me", color: "cyan" },
  ];

  return (
    <main className="min-h-screen bg-[#f8fafc] px-5 py-10 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Hero */}
        <header className="relative overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-violet-50 p-8 shadow-sm sm:p-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-100/50 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-violet-100/50 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-teal-700">
              Creative Portfolio
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              {name}
              <span className="text-teal-500">.</span>
            </h1>

            {title && (
              <p className="mt-5 text-lg leading-8 text-slate-600">
                {title}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-600">
              {email && (
                <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                  {email}
                </span>
              )}
              {phone && (
                <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                  {phone}
                </span>
              )}
              {location && (
                <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                  {location}
                </span>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {socialLinks.map((link, index) => (
                  <a
                    key={`${link.label}-${index}`}
                    href={formatUrl(link.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* About */}
        {summary && (
          <section className="rounded-3xl border border-violet-100 bg-white p-7 shadow-sm sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
              A little about me
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              My Story
            </h2>
            <p className="mt-5 max-w-4xl text-sm leading-8 text-slate-600">
              {summary}
            </p>
          </section>
        )}

        {/* Skills */}
        {skillCategories.length > 0 && (
          <section className="rounded-3xl border border-cyan-100 bg-white p-7 shadow-sm sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              What I bring
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Skills & Expertise
            </h2>

            <div className="mt-7 grid items-start gap-6 md:grid-cols-2">
              {skillCategories.map((category) => (
                <div
                  key={category.category}
                  className="rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 p-6"
                >
                  <h3 className="text-sm font-bold capitalize text-teal-800">
                    {category.category.replace(/_/g, " ")}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill, index) => {
                      const value =
                        typeof skill === "string"
                          ? skill
                          : skill?.name || skill?.skill || "";

                      if (!value) return null;

                      return (
                        <span
                          key={`${value}-${index}`}
                          className="rounded-full border border-white bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
                        >
                          {value}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Other resume sections */}
        {sections.map(({ key, title, color }, index) => {
          const items = data[key];

          if (!Array.isArray(items) || items.length === 0) {
            return null;
          }

          const accent =
            color === "violet"
              ? "border-violet-200"
              : color === "cyan"
                ? "border-cyan-200"
                : "border-teal-200";

          return (
            <section
              key={key}
              className={`rounded-3xl border-l-4 ${accent} bg-white p-7 shadow-sm sm:p-9`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Section {String(index + 1).padStart(2, "0")}
              </p>

              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                {title}
              </h2>

              <div className="mt-6">
                <MinimalPortfolioList items={items} />
              </div>
            </section>
          );
        })}

        <footer className="py-8 text-center text-xs text-slate-400">
          Designed with Portlify
        </footer>
      </div>
    </main>
  );
}

export default CreativeTemplate;

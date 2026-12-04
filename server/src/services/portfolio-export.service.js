
import { ZipArchive } from 'archiver';
import { PassThrough } from 'node:stream';
import { findPortfolioByIdAndUser } from '../repositories/portfolio.repository.js';

const SECTION_CONFIG = [
  { key: 'education', title: 'Education' },
  { key: 'work_experience', title: 'Work Experience' },
  { key: 'internships', title: 'Internships' },
  { key: 'projects', title: 'Projects' },
  { key: 'certifications', title: 'Certifications' },
  { key: 'achievements', title: 'Achievements' },
  { key: 'volunteering', title: 'Volunteering' },
  { key: 'publications', title: 'Publications' },
  { key: 'languages', title: 'Languages' },
  { key: 'awards', title: 'Awards' },
  { key: 'custom_sections', title: 'Additional Information' },
];

const escapeHtml = (value) => {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

const formatLabel = (value) => {
  return value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatValue = (value) => {
  if (value === null || value === undefined || value === '') {
    return '';
  }

  if (Array.isArray(value)) {
    return value.map(formatValue).filter(Boolean).join(', ');
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, item]) => item !== null && item !== undefined && item !== '')
      .map(([key, item]) => {
        return `${formatLabel(key)}: ${formatValue(item)}`;
      })
      .join(' | ');
  }

  return String(value);
};

const safeUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) {
    return null;
  }

  const url = /^https?:\/\//i.test(value)
    ? value
    : `https://${value}`;

  try {
    const parsed = new URL(url);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
};

const renderFields = (item) => {
  if (!item || typeof item !== 'object') {
    const value = formatValue(item);

    return value
      ? `<p class="item-text">${escapeHtml(value)}</p>`
      : '';
  }

  return Object.entries(item)
    .filter(([, value]) => {
      return (
        value !== null &&
        value !== undefined &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0)
      );
    })
    .map(([key, value]) => `
      <div class="field">
        <span class="field-label">${escapeHtml(formatLabel(key))}</span>
        <p>${escapeHtml(formatValue(value))}</p>
      </div>
    `)
    .join('');
};

const renderList = (items) => {
  if (!Array.isArray(items) || !items.length) {
    return '';
  }

  return items
    .map((item) => `
      <article class="item">
        ${renderFields(item)}
      </article>
    `)
    .join('');
};

const renderSkills = (skills) => {
  if (!skills || (typeof skills !== 'object')) {
    return '';
  }

  if (Array.isArray(skills)) {
    const values = skills
      .map((skill) =>
        typeof skill === 'string'
          ? skill
          : skill?.name || skill?.skill || ''
      )
      .filter(Boolean);

    if (!values.length) return '';

    return `
      <div class="skill-list">
        ${values.map((skill) =>
          `<span class="skill">${escapeHtml(skill)}</span>`
        ).join('')}
      </div>
    `;
  }

  return Object.entries(skills)
    .filter(([, values]) => Array.isArray(values) && values.length)
    .map(([category, values]) => {
      const validSkills = values
        .map((skill) =>
          typeof skill === 'string'
            ? skill
            : skill?.name || skill?.skill || ''
        )
        .filter(Boolean);

      if (!validSkills.length) return '';

      return `
        <div class="skill-category">
          <h3>${escapeHtml(formatLabel(category))}</h3>
          <div class="skill-list">
            ${validSkills.map((skill) =>
              `<span class="skill">${escapeHtml(skill)}</span>`
            ).join('')}
          </div>
        </div>
      `;
    })
    .join('');
};

const getLocation = (location) => {
  if (typeof location === 'string') return location;

  if (location && typeof location === 'object') {
    return [
      location.city,
      location.state,
      location.country,
    ].filter(Boolean).join(', ') || location.address || '';
  }

  return '';
};

const renderSocialLinks = (personal) => {
  const links = [
    ...(Array.isArray(personal.social_links)
      ? personal.social_links
      : []),
    ...(personal.personal_website
      ? [{ platform: 'Personal Website', url: personal.personal_website }]
      : []),
  ];

  return links
    .map((link) => {
      const url = safeUrl(link?.url);

      if (!url) return '';

      return `
        <a href="${escapeHtml(url)}"
           target="_blank"
           rel="noopener noreferrer">
          ${escapeHtml(link.platform || 'Website')}
        </a>
      `;
    })
    .join('');
};

const getTemplateStyles = (templateKey) => {
  const themes = {
    modern: {
      background: '#f0fdfa',
      accent: '#0f766e',
      heading: '#134e4a',
      border: '#ccfbf1',
    },
    minimal: {
      background: '#ffffff',
      accent: '#0f766e',
      heading: '#0f172a',
      border: '#e2e8f0',
    },
    creative: {
      background: '#f8fafc',
      accent: '#7c3aed',
      heading: '#1e293b',
      border: '#ddd6fe',
    },
  };

  return themes[templateKey] || themes.modern;
};

const buildPortfolioHtml = (portfolio) => {
  const data = portfolio.portfolio_data || {};
  const personal = data.personal_details || {};
  const templateKey = portfolio.template_key || 'modern';

  const theme = getTemplateStyles(templateKey);

  const name = personal.full_name || portfolio.title || 'My Portfolio';

  const title =
    personal.profile_title ||
    personal.title ||
    personal.designation ||
    '';

  const summary =
    personal.professional_summary ||
    data.professional_summary ||
    '';

  const location = getLocation(personal.location);

  const contactDetails = [
    personal.email,
    personal.phone,
    location,
  ].filter(Boolean);

  const sections = SECTION_CONFIG
    .map(({ key, title }) => {
      const items = data[key];

      if (!Array.isArray(items) || !items.length) {
        return '';
      }

      const content = renderList(items);

      if (!content) return '';

      return `
        <section class="section">
          <h2>${escapeHtml(title)}</h2>
          <div class="items">${content}</div>
        </section>
      `;
    })
    .join('');

  const skills = renderSkills(data.skills);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <meta name="description"
        content="${escapeHtml(title || name + "'s professional portfolio")}">

  <title>${escapeHtml(name)} | Portfolio</title>

  <link rel="stylesheet" href="assets/css/style.css">

  <style>
    :root {
      --page-background: ${theme.background};
      --accent: ${theme.accent};
      --heading: ${theme.heading};
      --border: ${theme.border};
    }
  </style>
</head>

<body>

  <main class="container">

    <header class="hero">
      <p class="eyebrow">Professional Portfolio</p>

      <h1>${escapeHtml(name)}</h1>

      ${title ? `<p class="profile-title">${escapeHtml(title)}</p>` : ''}

      <div class="contact">
        ${contactDetails.map((item) =>
          `<span>${escapeHtml(item)}</span>`
        ).join('')}
      </div>

      <nav class="social-links">
        ${renderSocialLinks(personal)}
      </nav>
    </header>

    ${summary ? `
      <section class="section summary">
        <h2>Professional Summary</h2>
        <p>${escapeHtml(summary)}</p>
      </section>
    ` : ''}

    ${skills ? `
      <section class="section">
        <h2>Skills & Expertise</h2>
        ${skills}
      </section>
    ` : ''}

    ${sections}

    <footer>
      <p>${escapeHtml(name)}</p>
      <p>Portfolio created with Portlify</p>
    </footer>

  </main>

  <script src="assets/js/script.js"></script>

</body>
</html>`;
};

const buildCss = () => `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--page-background);
  color: #334155;
  line-height: 1.7;
}

.container {
  max-width: 1000px;
  margin: auto;
  padding: 50px 24px;
}

.hero {
  background: white;
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 45px;
  margin-bottom: 35px;
}

.eyebrow {
  color: var(--accent);
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 3px;
  text-transform: uppercase;
}

h1 {
  color: var(--heading);
  font-size: clamp(32px, 6vw, 52px);
  margin: 18px 0;
  line-height: 1.2;
}

.profile-title {
  color: var(--accent);
  font-size: 19px;
  margin-bottom: 20px;
}

.contact,
.social-links,
.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contact span,
.skill {
  background: var(--page-background);
  border: 1px solid var(--border);
  border-radius: 30px;
  padding: 7px 14px;
  font-size: 13px;
}

.social-links {
  margin-top: 25px;
}

.social-links a {
  color: var(--accent);
  font-weight: 600;
  text-decoration: none;
}

.section {
  background: white;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 25px;
}

.section h2 {
  color: var(--heading);
  font-size: 23px;
  margin-bottom: 22px;
}

.summary p {
  line-height: 1.9;
}

.item {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 15px;
  background: white;
}

.item:last-child {
  margin-bottom: 0;
}

.field {
  margin-bottom: 13px;
  overflow-wrap: anywhere;
}

.field:last-child {
  margin-bottom: 0;
}

.field-label {
  color: var(--accent);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.field p {
  margin-top: 4px;
  font-size: 14px;
  white-space: pre-wrap;
}

.item-text {
  font-size: 14px;
}

.skill-category {
  margin-bottom: 20px;
}

.skill-category h3 {
  text-transform: capitalize;
  margin-bottom: 12px;
  color: var(--heading);
}

.skill {
  display: inline-block;
  margin-bottom: 8px;
}

footer {
  text-align: center;
  padding: 30px 10px;
  color: #94a3b8;
  font-size: 12px;
}

@media (max-width: 600px) {
  .container {
    padding: 25px 14px;
  }

  .hero,
  .section {
    padding: 23px;
  }

  .contact {
    flex-direction: column;
  }
}

@media print {
  body {
    background: white;
  }

  .container {
    max-width: 100%;
    padding: 15px;
  }

  .hero,
  .section,
  .item {
    break-inside: avoid;
    box-shadow: none;
  }

  a {
    color: inherit;
  }
}
`;

const buildJavascript = () => `
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a').forEach((link) => {
    link.setAttribute('rel', 'noopener noreferrer');
  });
});
`;


const createZipBuffer = async (files) => {
  return new Promise((resolve, reject) => {
    const archive = new ZipArchive({
      zlib: { level: 9 },
    });

    const chunks = [];

    archive.on('data', (chunk) => {
      chunks.push(chunk);
    });

    archive.on('end', () => {
      resolve(Buffer.concat(chunks));
    });

    archive.on('error', reject);

    for (const file of files) {
      archive.append(file.content, {
        name: file.name,
      });
    }

    archive.finalize().catch(reject);
  });
};


export const generatePortfolioDownload = async (
  userId,
  portfolioId
) => {
  if (!userId || !portfolioId) {
    const error = new Error('User ID and portfolio ID are required');
    error.statusCode = 400;
    throw error;
  }

  const portfolio = await findPortfolioByIdAndUser(
    portfolioId,
    userId
  );

  if (!portfolio) {
    const error = new Error('Portfolio not found');
    error.statusCode = 404;
    throw error;
  }

  const portfolioData = portfolio.get
    ? portfolio.get({ plain: true })
    : portfolio;

  const html = buildPortfolioHtml(portfolioData);
  const css = buildCss();
  const javascript = buildJavascript();

  const zipBuffer = await createZipBuffer([
    {
      name: 'index.html',
      content: html,
    },
    {
      name: 'assets/css/style.css',
      content: css,
    },
    {
      name: 'assets/js/script.js',
      content: javascript,
    },
  ]);

  const filename = (portfolioData.slug || 'portfolio')
    .replace(/[^a-zA-Z0-9-_]/g, '-');

  return {
    buffer: zipBuffer,
    filename: `${filename}.zip`,
  };
};

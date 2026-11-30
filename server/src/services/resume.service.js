
import { extractPdfText } from './pdf.service.js';
import { saveResume } from '../repositories/resume.repository.js';
import { parseResumeWithAI } from './ai.service.js';

/* --------------------------------------------------
   COMMON HELPERS
-------------------------------------------------- */

const toText = (value) => {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed || null;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return null;
};

const pick = (...values) => {
  for (const value of values) {
    const text = toText(value);

    if (text !== null) {
      return text;
    }
  }

  return null;
};

const toArray = (value, splitString = false) => {
  if (Array.isArray(value)) {
    return value
      .flat(Infinity)
      .map(toText)
      .filter(Boolean);
  }

  if (typeof value === 'string' && value.trim()) {
    if (splitString) {
      return value
        .split(/[,;\n•]+/)
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [value.trim()];
  }

  return [];
};

const normalizeUrl = (value) => {
  const url = toText(value);

  if (!url) return null;

  // Keep the original URL exactly as supplied.
  // Do not add a protocol or construct a URL.
  const isHttpUrl = /^https?:\/\/\S+$/i.test(url);

  const isBareDomain =
    /^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s]*)?$/i.test(
      url
    );

  return isHttpUrl || isBareDomain ? url : null;
};

const extractSourceUrls = (text = '') => {
  const matches =
    text.match(/(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];

  return new Set(
    matches.map((url) =>
      url.replace(/[.,;:!?)}\]]+$/g, '')
    )
  );
};

const normalizeProjectUrl = (value, sourceUrls) => {
  const url = normalizeUrl(value);

  if (!url || !sourceUrls.has(url.replace(/[.,;:!?)}\]]+$/g, ''))) {
    return null;
  }

  return url;
};

const normalizeObjectArray = (value) => {
  return Array.isArray(value)
    ? value.filter(
        (item) => item && typeof item === 'object' && !Array.isArray(item)
      )
    : [];
};

/* --------------------------------------------------
   LOCATION NORMALIZATION
-------------------------------------------------- */

const normalizeLocation = (location) => {
  if (
    location &&
    typeof location === 'object' &&
    !Array.isArray(location)
  ) {
    return {
      city: pick(location.city, location.town),
      state: pick(location.state, location.province, location.region),
      country: pick(location.country, location.nation),
      address: pick(
        location.address,
        location.full_address,
        location.formatted_address
      ),
    };
  }

  const address = toText(location);

  if (!address) {
    return {
      city: null,
      state: null,
      country: null,
      address: null,
    };
  }

  const parts = address
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  // Only split when the source contains enough parts
  // to reasonably represent city, state and country.
  if (parts.length === 3) {
    return {
      city: parts[0],
      state: parts[1],
      country: parts[2],
      address,
    };
  }

  return {
    city: null,
    state: null,
    country: null,
    address,
  };
};

/* --------------------------------------------------
   SOCIAL LINKS NORMALIZATION
-------------------------------------------------- */

const normalizeSocialLinks = (personalDetails) => {
  const links = [];
  const seen = new Set();

  const addLink = (platform, url, username = null) => {
    const normalizedUrl = normalizeUrl(url);

    if (!normalizedUrl) return;

    const normalizedPlatform = pick(platform) || 'Other';

    const key = `${normalizedPlatform.toLowerCase()}|${normalizedUrl.toLowerCase()}`;

    if (seen.has(key)) return;

    seen.add(key);

    links.push({
      platform: normalizedPlatform,
      url: normalizedUrl,
      username: toText(username),
    });
  };

  const source = personalDetails.social_links;

  if (Array.isArray(source)) {
    source.forEach((link) => {
      if (typeof link === 'string') {
        addLink('Other', link);
      } else if (link && typeof link === 'object') {
        addLink(
          link.platform ?? link.name,
          link.url ?? link.link ?? link.profile_url,
          link.username ?? link.user_name
        );
      }
    });
  } else if (source && typeof source === 'object') {
    Object.entries(source).forEach(([platform, url]) => {
      if (typeof url === 'string') {
        addLink(platform, url);
      } else if (url && typeof url === 'object') {
        addLink(
          platform,
          url.url ?? url.link,
          url.username
        );
      }
    });
  } else if (typeof source === 'string') {
    addLink('Other', source);
  }

  // Groq may return these as separate properties
  // instead of putting them inside social_links.
  const separateProfiles = [
    ['LinkedIn', personalDetails.linkedin],
    ['GitHub', personalDetails.github],
    ['GitLab', personalDetails.gitlab],
    ['Behance', personalDetails.behance],
    ['Dribbble', personalDetails.dribbble],
    ['Stack Overflow', personalDetails.stackoverflow],
  ];

  separateProfiles.forEach(([platform, url]) => {
    addLink(platform, url);
  });

  return links;
};

/* --------------------------------------------------
   PERSONAL DETAILS
-------------------------------------------------- */

const normalizePersonalDetails = (data) => {
  const personal = data?.personal_details || {};

  return {
    full_name: pick(
      personal.full_name,
      personal.name,
      personal.candidate_name,
      personal.applicant_name
    ),

    profile_title: pick(
      personal.profile_title,
      personal.professional_title,
      personal.headline,
      personal.career_title,
      personal.job_title
    ),

    professional_summary: pick(
      personal.professional_summary,
      personal.summary,
      personal.profile_summary,
      personal.career_objective,
      personal.bio,
      personal.about_me
    ),

    email: pick(personal.email, personal.e_mail, personal.mail_id),

    phone: pick(
      personal.phone,
      personal.mobile,
      personal.contact_number,
      personal.phone_number
    ),

    location: normalizeLocation(
      personal.location ??
      personal.address
    ),

    profile_image: normalizeUrl(
      personal.profile_image ?? personal.image_url
    ),

    date_of_birth: pick(
      personal.date_of_birth,
      personal.dob,
      personal.birth_date
    ),

    social_links: normalizeSocialLinks(personal),

    personal_website: pick(
      personal.personal_website,
      personal.portfolio_website,
      personal.website,
      personal.portfolio
    ),

    interests: toArray(
      personal.interests,
      true
    ),

    hobbies: toArray(
      personal.hobbies,
      true
    ),
  };
};

/* --------------------------------------------------
   EDUCATION
-------------------------------------------------- */

const normalizeEducation = (data) => {
  const records = normalizeObjectArray(data?.education);

  return records.map((item) => ({
    degree: pick(
      item.degree,
      item.qualification,
      item.course,
      item.program
    ),

    institution: pick(
      item.institution,
      item.college,
      item.university,
      item.school,
      item.institute
    ),

    specialization: pick(
      item.specialization,
      item.field_of_study,
      item.major,
      item.branch,
      item.stream
    ),

    start_date: pick(
      item.start_date,
      item.start_year,
      item.from,
      item.joining_year
    ),

    end_date: pick(
      item.end_date,
      item.end_year,
      item.to,
      item.graduation_year,
      item.passing_year
    ),

    grade: pick(
      item.grade,
      item.gpa,
      item.cgpa,
      item.percentage,
      item.marks,
      item.academic_score
    ),

    description: pick(
      item.description,
      item.coursework,
      item.academic_details
    ),
  }));
};

/* --------------------------------------------------
   WORK EXPERIENCE
-------------------------------------------------- */

const normalizeWorkExperience = (data) => {
  const records = normalizeObjectArray(data?.work_experience);

  return records.map((item) => ({
    company: pick(
      item.company,
      item.employer,
      item.organization,
      item.workplace
    ),

    designation: pick(
      item.designation,
      item.job_title,
      item.title,
      item.position,
      item.role
    ),

    employment_type: pick(
      item.employment_type,
      item.job_type,
      item.work_type
    ),

    location: pick(
      item.location,
      item.work_location,
      item.office_location
    ),

    start_date: pick(
      item.start_date,
      item.from,
      item.joining_date
    ),

    end_date: pick(
      item.end_date,
      item.to,
      item.last_working_date
    ),

    responsibilities: toArray(
      item.responsibilities ??
      item.duties ??
      item.contributions ??
      item.achievements ??
      item.description
    ),
  }));
};

/* --------------------------------------------------
   INTERNSHIPS
-------------------------------------------------- */

const normalizeInternships = (data) => {
  const records = normalizeObjectArray(data?.internships);

  return records.map((item) => ({
    organization: pick(
      item.organization,
      item.company,
      item.institution,
      item.internship_provider
    ),

    role: pick(
      item.role,
      item.title,
      item.position,
      item.designation,
      item.internship_title
    ),

    location: pick(
      item.location,
      item.internship_location,
      item.work_location
    ),

    start_date: pick(
      item.start_date,
      item.from,
      item.starting_date
    ),

    end_date: pick(
      item.end_date,
      item.to,
      item.ending_date
    ),

    description: pick(
      item.description,
      item.responsibilities,
      item.tasks,
      item.work_performed,
      item.internship_details
    ),
  }));
};

/* --------------------------------------------------
   SKILLS
-------------------------------------------------- */

const normalizeSkills = (data) => {
  const skills = data?.skills || {};

  return {
    technical: toArray(
      skills.technical ??
      skills.technical_skills ??
      skills.programming_languages ??
      skills.technologies,
      true
    ),

    professional: toArray(
      skills.professional ??
      skills.professional_skills ??
      skills.core_competencies,
      true
    ),

    soft: toArray(
      skills.soft ??
      skills.soft_skills ??
      skills.interpersonal_skills,
      true
    ),

    industry_specific: toArray(
      skills.industry_specific ??
      skills.domain_knowledge ??
      skills.industry_skills,
      true
    ),

    tools: toArray(
      skills.tools ??
      skills.software ??
      skills.platforms ??
      skills.development_tools,
      true
    ),

    other: toArray(
      skills.other ??
      skills.additional_skills,
      true
    ),
  };
};

/* --------------------------------------------------
   PROJECTS
-------------------------------------------------- */
const normalizeProjects = (data, sourceUrls) => {
  const records = normalizeObjectArray(data?.projects);

  return records
    .map((item) => ({
      name: pick(
        item.name,
        item.project_name,
        item.project_title,
        item.title,
        item.application_name
      ),

      category: pick(
        item.category,
        item.project_type,
        item.domain,
        item.project_category
      ),

      description: pick(
        item.description,
        item.overview,
        item.about,
        item.project_details
      ),

      role: pick(
        item.role,
        item.contribution,
        item.my_role,
        item.responsibilities
      ),

      technologies: toArray(
        item.technologies ??
        item.tech_stack ??
        item.technology_stack ??
        item.tools_used ??
        item.frameworks,
        true
      ),

      skills_used: toArray(
        item.skills_used ??
        item.skills_applied ??
        item.key_skills,
        true
      ),

      project_url: normalizeProjectUrl(
        item.project_url ??
        item.live_url ??
        item.demo_url ??
        item.website_url,
        sourceUrls
      ),

      github_url: normalizeProjectUrl(
        item.github_url ??
        item.repository_url ??
        item.source_code_url,
        sourceUrls
      ),
    }))
    .filter((item) =>
      [
        item.name,
        item.category,
        item.description,
        item.role,
        item.technologies.length,
        item.skills_used.length,
        item.project_url,
        item.github_url,
      ].some(Boolean)
    );
};

/* --------------------------------------------------
   CERTIFICATIONS
-------------------------------------------------- */

const normalizeCertifications = (data) => {
  return normalizeObjectArray(data?.certifications).map((item) => ({
    name: pick(
      item.name,
      item.certificate_name,
      item.certification_title,
      item.license_name
    ),

    issuing_organization: pick(
      item.issuing_organization,
      item.issuer,
      item.provided_by,
      item.certified_by
    ),

    issue_date: pick(
      item.issue_date,
      item.issued_on,
      item.completion_date
    ),

    expiry_date: pick(
      item.expiry_date,
      item.valid_until,
      item.expiration_date
    ),

    credential_url: normalizeUrl(
      item.credential_url ??
      item.certificate_url ??
      item.verification_link
    ),
  }));
};

/* --------------------------------------------------
   ACHIEVEMENTS
-------------------------------------------------- */

const normalizeAchievements = (data) => {
  return normalizeObjectArray(data?.achievements).map((item) => ({
    title: pick(
      item.title,
      item.achievement,
      item.accomplishment,
      item.recognition
    ),

    description: pick(
      item.description,
      item.details,
      item.explanation
    ),

    date: pick(
      item.date,
      item.achievement_date,
      item.year
    ),
  }));
};

/* --------------------------------------------------
   VOLUNTEERING
-------------------------------------------------- */

const normalizeVolunteering = (data) => {
  return normalizeObjectArray(data?.volunteering).map((item) => ({
    organization: pick(
      item.organization,
      item.ngo,
      item.community,
      item.institution
    ),

    role: pick(
      item.role,
      item.position,
      item.volunteer_role
    ),

    duration: pick(
      item.duration,
      item.period,
      item.dates
    ),

    description: pick(
      item.description,
      item.activities,
      item.contributions
    ),
  }));
};

/* --------------------------------------------------
   PUBLICATIONS
-------------------------------------------------- */

const normalizePublications = (data) => {
  return normalizeObjectArray(data?.publications).map((item) => ({
    title: pick(
      item.title,
      item.research_title,
      item.paper_title,
      item.article_title
    ),

    publisher: pick(
      item.publisher,
      item.journal,
      item.conference,
      item.publication
    ),

    publication_date: pick(
      item.publication_date,
      item.published_on,
      item.date
    ),

    url: normalizeUrl(
      item.url ??
      item.paper_link ??
      item.article_link
    ),
  }));
};

/* --------------------------------------------------
   LANGUAGES
-------------------------------------------------- */

const normalizeLanguages = (data) => {
  const source = data?.languages;

  if (!Array.isArray(source)) return [];

  return source
    .map((item) => {
      if (typeof item === 'string') {
        return {
          language: toText(item),
          proficiency: null,
        };
      }

      return {
        language: pick(
          item?.language,
          item?.name
        ),

        proficiency: pick(
          item?.proficiency,
          item?.fluency,
          item?.level
        ),
      };
    })
    .filter((item) => item.language);
};

/* --------------------------------------------------
   AWARDS
-------------------------------------------------- */

const normalizeAwards = (data) => {
  return normalizeObjectArray(data?.awards).map((item) => ({
    title: pick(
      item.title,
      item.award_name,
      item.honor,
      item.recognition
    ),

    organization: pick(
      item.organization,
      item.awarding_organization,
      item.presented_by
    ),

    date: pick(
      item.date,
      item.award_date,
      item.year
    ),

    description: pick(
      item.description,
      item.award_details,
      item.details
    ),
  }));
};

/* --------------------------------------------------
   CUSTOM SECTIONS
-------------------------------------------------- */

const normalizeCustomSections = (data) => {
  return normalizeObjectArray(data?.custom_sections)
    .map((section) => ({
      section_title: pick(
        section.section_title,
        section.title,
        section.name
      ),

      description: pick(
        section.description,
        section.details
      ),

      items: normalizeObjectArray(section.items).map((item) => ({
        label: pick(
          item.label,
          item.name,
          item.title
        ),

        value: pick(
          item.value,
          item.description,
          item.details
        ),
      })),
    }))
    .filter(
  (section) =>
    section.description ||
    section.items.some((item) => item.label || item.value)
);
};

/* --------------------------------------------------
   MAIN NORMALIZATION
-------------------------------------------------- */
export const normalizeResumeData = (data, extractedText = '') => {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error(
      'Invalid resume data received for normalization.'
    );
  }

  const sourceUrls = extractSourceUrls(extractedText);

  return {
    personal_details: normalizePersonalDetails(data),

    education: normalizeEducation(data),

    work_experience: normalizeWorkExperience(data),

    internships: normalizeInternships(data),

    skills: normalizeSkills(data),

    projects: normalizeProjects(data, sourceUrls),

    certifications: normalizeCertifications(data),

    achievements: normalizeAchievements(data),

    volunteering: normalizeVolunteering(data),

    publications: normalizePublications(data),

    languages: normalizeLanguages(data),

    awards: normalizeAwards(data),

    custom_sections: normalizeCustomSections(data),
  };
};

/* --------------------------------------------------
   RESUME UPLOAD SERVICE
-------------------------------------------------- */

export const uploadResumeService = async (userId, file) => {
  if (!userId) {
    const error = new Error('User authentication is required.');
    error.statusCode = 401;
    throw error;
  }

  if (!file?.buffer) {
    const error = new Error('Please upload a valid resume PDF.');
    error.statusCode = 400;
    throw error;
  }

  const extractedText = await extractPdfText(file.buffer);

  if (!extractedText || !extractedText.trim()) {
    const error = new Error(
      'Unable to extract text from this PDF. Please upload a text-based PDF.'
    );

    error.statusCode = 400;
    throw error;
  }

  const aiParsedData = await parseResumeWithAI(extractedText);  

  console.log(
  'RAW AI SKILLS:',
  JSON.stringify(aiParsedData.skills, null, 2)
);

 const parsedData = normalizeResumeData(aiParsedData, extractedText);

 console.log(
  'SKILLS BEFORE NORMALIZATION:',
  aiParsedData.skills.technical.length
);

console.log(
  'SKILLS AFTER NORMALIZATION:',
  normalizeResumeData(aiParsedData, extractedText).skills.technical.length
);

  const personalDetails = parsedData.personal_details;

  if (!personalDetails.full_name) {
    const error = new Error(
      'We could not identify your full name from the resume. Please provide a resume containing your full name.'
    );

    error.statusCode = 422;
    throw error;
  }

  const hasMeaningfulProfileData = [
    parsedData.education.length,
    parsedData.work_experience.length,
    parsedData.internships.length,
    parsedData.projects.length,
    parsedData.skills.technical.length,
    parsedData.skills.professional.length,
    parsedData.skills.soft.length,
    parsedData.skills.industry_specific.length,
    parsedData.skills.tools.length,
    parsedData.skills.other.length,
    Boolean(personalDetails.professional_summary),
  ].some(Boolean);

  if (!hasMeaningfulProfileData) {
    const error = new Error(
      'We could not find enough meaningful profile information to generate a portfolio. Please provide education, experience, projects, skills or a professional summary.'
    );

    error.statusCode = 422;
    throw error;
  }

  const resume = await saveResume({
    user_id: userId,
    original_file_name: file.originalname,
    file_size: file.size,
    extracted_text: extractedText,
    parsed_data: parsedData,
  });

  return {
    resume_id: resume[0].id,
    original_file_name: file.originalname,
    file_size: file.size,
  };
};

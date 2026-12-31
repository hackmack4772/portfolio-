import { PROFILE } from './profile.js';
const obj = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
// Public content must remain useful even if the database is empty or malformed.
const list = (value, fallback, valid) => {
  const entries = Array.isArray(value) ? value.filter(item => item && typeof item === 'object' && valid(item)) : [];
  return entries.length ? entries : fallback;
};
const present = value => typeof value === 'string' && Boolean(value.trim());
const mergeText = (base, remote) => {
  const result = { ...base };
  for (const [key, value] of Object.entries(obj(remote))) {
    if (typeof base[key] === 'string') {
      if (present(value) || (typeof value === 'string' && ['resumeURL', 'photoURL'].includes(key))) result[key] = value;
    } else if (Object.hasOwn(base,key)) result[key] = value;
  }
  return result;
};

// Older Firestore documents and v4 caches predate the split into two roles.
// Restrict repairs to known records so unrelated CMS edits still take precedence.
const employer = 'Shine Dezign Infonet';
const shineRoles = PROFILE.about.experience.filter(job => job.company === employer);
function normalizeExperience(jobs) {
  const combined = job => job.company === employer && /^Sep 2022\s*[-–]\s*Sep 2025$/.test(job.period);
  return jobs.flatMap(job => {
    if (job.company !== employer) return job;
    if (combined(job)) {
      return shineRoles.filter(role => !jobs.some(other =>
        other.company === employer && other.period === role.period));
    }
    const role = shineRoles.find(item => item.period === job.period);
    return role && /^Mohali(, India)?$/i.test(job.location)
      ? { ...job, location: role.location } : job;
  });
}

function normalizeProjects(items) {
  const projects = items.map(project => project.title === 'Sykii - Anonymous Social Networking App'
    ? { ...project, title: 'Syki - Anonymous Social Networking App' } : project);
  const previous = PROFILE.projects.filter(project => project.title !== 'Enterprise PWA migration');
  const byTitle = new Map(projects.map(project => [project.title, project]));
  if (projects.length === previous.length && previous.every(project => byTitle.has(project.title))) {
    return PROFILE.projects.map(project => byTitle.get(project.title) ?? project);
  }
  return projects;
}

function normalizeSkills(skills) {
  const names = new Set(skills.map(skill => skill.name));
  const missing = PROFILE.skills.filter(skill => !names.has(skill.name));
  if (missing.every(skill => ['React Native', 'JavaScript', 'Keycloak', 'Jest'].includes(skill.name))) {
    return [...skills, ...missing];
  }
  return skills;
}

export function mergeProfile(value = {}) {
  const incoming = obj(value);
  const about = mergeText(PROFILE.about, incoming.about);
  about.experience = list(about.experience, PROFILE.about.experience, v => present(v.company) && present(v.position));
  about.experience = normalizeExperience(about.experience);
  about.education = list(about.education, PROFILE.about.education, v => present(v.institution) && present(v.degree));
  const contact = mergeText(PROFILE.contact, incoming.contact);
  contact.socialLinks = mergeText(PROFILE.contact.socialLinks, contact.socialLinks);
  return {
    ...PROFILE,
    about,
    contact,
    colors: incoming.colors ? obj(incoming.colors) : null,
    skills: normalizeSkills(list(incoming.skills, PROFILE.skills, v => present(v.name))),
    projects: normalizeProjects(list(incoming.projects, PROFILE.projects, v => present(v.title))),
  };
}

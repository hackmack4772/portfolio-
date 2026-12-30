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
export function mergeProfile(value = {}) {
  const incoming = obj(value);
  const about = mergeText(PROFILE.about, incoming.about);
  about.experience = list(about.experience, PROFILE.about.experience, v => present(v.company) && present(v.position));
  about.education = list(about.education, PROFILE.about.education, v => present(v.institution) && present(v.degree));
  const contact = mergeText(PROFILE.contact, incoming.contact);
  contact.socialLinks = mergeText(PROFILE.contact.socialLinks, contact.socialLinks);
  return {
    ...PROFILE,
    about,
    contact,
    colors: incoming.colors ? obj(incoming.colors) : null,
    skills: list(incoming.skills, PROFILE.skills, v => present(v.name)),
    projects: list(incoming.projects, PROFILE.projects, v => present(v.title)),
  };
}

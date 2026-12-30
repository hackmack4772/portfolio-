// Safe canonical profile sync. Dry run never connects to Firebase. Explicit --write
// uses Application Default Credentials; no client-side authorization bypass.
import { createRequire } from 'node:module';
import { PROFILE } from '../src/data/profile.js';
const slug = value => String(value).split("/").join("-").replaceAll(".", "-").replaceAll("#", "-").replaceAll("$", "-").replaceAll("[", "-").replaceAll("]", "-").trim();
const { about, contact, skills, projects } = PROFILE;
const entries = [
  ['content/about', about], ['content/contact', contact],
  ...skills.map(({ id, ...data }) => ['skills/' + slug(id || data.name), data]),
  ...projects.map(({ id, ...data }) => ['hackmack/user_projects/projectsData/' + slug(id), data]),
];
console.log(`Planned merge: ${entries.length} documents; no documents will be deleted.`);
if (!process.argv.includes('--write')) {
  console.log('Dry run only. Pass --write with authenticated Admin SDK credentials to apply.');
} else {
  const projectId = process.env.GOOGLE_CLOUD_PROJECT;
  if (projectId !== 'hackmack4772') throw new Error('Set GOOGLE_CLOUD_PROJECT=hackmack4772 explicitly to write.');
  const require = createRequire(new URL('../functions/package.json', import.meta.url));
  const { initializeApp, applicationDefault } = require('firebase-admin/app');
  const { getFirestore } = require('firebase-admin/firestore');
  const app = initializeApp({ projectId, credential: applicationDefault() });
  const db = getFirestore(app);
  const batch = db.batch();
  for (const [path, data] of entries) {
    // A previously uploaded résumé and profile image should survive canonical updates.
    const copy = { ...data };
    if (path === 'content/about') delete copy.photoURL;
    if (path === 'content/contact') delete copy.resumeURL;
    batch.set(db.doc(path), copy, { merge: true });
  }
  await batch.commit();
  console.log('Canonical content updated.');
}

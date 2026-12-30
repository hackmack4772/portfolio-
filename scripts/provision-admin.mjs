// Run only with verified project-owner Application Default Credentials.
// Usage: GOOGLE_CLOUD_PROJECT=hackmack4772 node scripts/provision-admin.mjs <verified-uid> --apply
import { createRequire } from 'node:module';
const uid = process.argv[2];
if (process.env.GOOGLE_CLOUD_PROJECT !== 'hackmack4772' || !uid || !process.argv.includes('--apply')) {
  throw new Error('Explicit project, verified Firebase Auth UID and --apply required.');
}
const require = createRequire(new URL('../functions/package.json', import.meta.url));
const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const auth = getAuth(initializeApp({ projectId: 'hackmack4772', credential: applicationDefault() }));
const user = await auth.getUser(uid);
if (user.disabled) throw new Error('Cannot grant administrator access to a disabled user.');
await auth.setCustomUserClaims(uid, { ...user.customClaims, admin: true });
console.log('Administrator claim configured. Sign out and back in to refresh the token.');

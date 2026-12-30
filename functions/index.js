const functions = require('firebase-functions/v1');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');
const { v2: cloudinary } = require('cloudinary');
const { createDeleteImage } = require('./delete-image.cjs');
const cors = require('cors')({ origin: ['https://hackmack.vercel.app', 'http://localhost:5173', 'http://localhost:4173'] });
initializeApp();

const readDoc = async (path) => {
  const snap = await getFirestore().doc(path).get();
  return snap.exists ? snap.data() : null;
};
const readList = async (path) => (await getFirestore().collection(path).get()).docs.map(d => ({ ...d.data(), id: d.id }));
const readSkills = async () => {
  const skills = await readList('skills');
  return skills.sort((a,b) => (a.order || 0) - (b.order || 0)).reduce((groups, skill) => {
    const category = typeof skill.category === 'string' ? skill.category : 'Other';
    (groups[category] ||= []).push(skill);
    return groups;
  }, Object.create(null));
};
const readers = Object.freeze({
  about: () => readDoc('content/about'),
  contact: () => readDoc('content/contact'),
  skills: readSkills,
  projects: () => readList('hackmack/user_projects/projectsData'),
});
const publicRequest = (handler) => functions.https.onRequest((req, res) => cors(req, res, async () => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  try { return await handler(req, res); }
  catch { return res.status(500).json({ error: 'Portfolio content unavailable' }); }
}));
exports.getPortfolioContent = publicRequest(async (_req, res) => {
  const [about, contact, skillsByCategory, projects] = await Promise.all(Object.values(readers).map(read => read()));
  return res.status(200).json({ about, contact, skillsByCategory, projects });
});
exports.getContent = publicRequest(async (req, res) => {
  const type = req.query.type;
  if (typeof type !== 'string' || !Object.hasOwn(readers,type)) return res.status(400).json({ error: 'Invalid content type' });
  return res.status(200).json(await readers[type]());
});
// Retain first-generation names to avoid silently replacing existing deployed functions.
// CLOUDINARY_URL must be configured as a Secret Manager secret before deploying.
exports.deleteImage = functions.runWith({ secrets: ['CLOUDINARY_URL'] }).https.onRequest((req, res) => cors(req,res,
  () => createDeleteImage({
    verifyToken: token => getAuth().verifyIdToken(token, true),
    destroy: async publicId => {
      if (!process.env.CLOUDINARY_URL) throw new Error('Cloudinary is not configured');
      cloudinary.config(true);
      cloudinary.config({ secure: true });
      return cloudinary.uploader.destroy(publicId);
    },
  })(req, res)));

// Existing trigger retained for deployment compatibility; public theme is static.
exports.updateColorScheme = functions.firestore.document('settings/colors').onUpdate(() => null);

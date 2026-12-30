function createDeleteImage({ verifyToken, destroy }) {
  return async (request, response) => {
    if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
    const token = request.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return response.status(401).json({ error: 'Authentication required' });
    let user;
    try { user = await verifyToken(token); }
    catch { return response.status(401).json({ error: 'Invalid credentials' }); }
    if (user.admin !== true) return response.status(403).json({ error: 'Administrator required' });
    const { publicId } = request.body || {};
    if (typeof publicId !== 'string' || !/^[a-zA-Z0-9_/-]{1,200}$/.test(publicId) || publicId.includes('//') || publicId.startsWith('/') || publicId.endsWith('/')) {
      return response.status(400).json({ error: 'Invalid publicId' });
    }
    try {
      const result = await destroy(publicId);
      return response.status(200).json(result);
    } catch {
      return response.status(500).json({ error: 'Image deletion failed' });
    }
  };
}
module.exports = { createDeleteImage };

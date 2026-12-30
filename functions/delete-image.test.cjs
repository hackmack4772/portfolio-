const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createDeleteImage } = require('./delete-image.cjs');
test('destructive function rejects missing, invalid and non-admin credentials before mutation', async () => {
  let mutations = 0;
  const handler = createDeleteImage({
    verifyToken: async token => { if (token === 'bad') throw new Error(); return { admin: token === 'admin' }; },
    destroy: async () => { mutations++; return { result: 'ok' }; },
  });
  async function request(method, token, publicId) {
    let status;
    await handler({method, get: () => token && 'Bearer ' + token, body: {publicId}},
      { status(code) { status = code; return this; }, json() {} });
    return status;
  }
  assert.equal(await request('GET', 'admin', 'example'),405);
  assert.equal(await request('POST',null,'example'),401);
  assert.equal(await request('POST','bad','example'),401);
  assert.equal(await request('POST','regular','example'),403);
  assert.equal(await request('POST','admin','../unsafe'),400);
  assert.equal(mutations,0);
  assert.equal(await request('POST','admin','portfolio/example'),200);
  assert.equal(mutations,1);
});

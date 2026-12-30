import { before, after, test } from 'node:test';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getMetadata, deleteObject } from 'firebase/storage';
import { readFileSync } from 'node:fs';
let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-portfolio',
    firestore: { host:'127.0.0.1',port:8080,rules:readFileSync('firestore.rules','utf8') },
    storage: { host:'127.0.0.1',port:9199,rules:readFileSync('storage.rules','utf8') },
  });
});
after(async () => { await env?.cleanup(); });
test('public records readable, writes restricted by administrator claim', async () => {
  const admin = env.authenticatedContext('admin', {admin:true}).firestore();
  const visitor = env.unauthenticatedContext().firestore();
  const ordinary = env.authenticatedContext('user').firestore();
  for (const path of ['content/about','content/contact','skills/test','hackmack/user_projects/projectsData/test']) {
    await assertSucceeds(setDoc(doc(admin,path),{name:'Example'}));
    await assertSucceeds(getDoc(doc(visitor,path)));
    await assertFails(setDoc(doc(visitor,path),{name:'No'}));
    await assertFails(setDoc(doc(ordinary,path),{name:'No'}));
    await assertFails(deleteDoc(doc(ordinary,path)));
    await assertSucceeds(deleteDoc(doc(admin,path)));
  }
  await assertFails(getDoc(doc(visitor,'settings/colors')));
  await assertSucceeds(setDoc(doc(admin,'settings/colors'),{primaryColor:'#ffffff'}));
  await assertFails(getDoc(doc(admin,'private/secret')));
  await assertFails(setDoc(doc(admin,'private/secret'),{secret:'No'}));
});
test('Storage permits admin image uploads, denies ordinary users, arbitrary folders and non-image files', async () => {
  const admin = env.authenticatedContext('admin',{admin:true}).storage();
  const ordinary = env.authenticatedContext('user').storage();
  const visitor = env.unauthenticatedContext().storage();
  const bytes = new Uint8Array([137,80,78,71]);
  await assertSucceeds(uploadBytes(ref(admin,'profile/test.png'),bytes,{contentType:'image/png'}));
  await assertSucceeds(getMetadata(ref(visitor,'profile/test.png')));
  await assertFails(uploadBytes(ref(ordinary,'profile/test2.png'),bytes,{contentType:'image/png'}));
  await assertFails(uploadBytes(ref(admin,'private/test.png'),bytes,{contentType:'image/png'}));
  await assertFails(uploadBytes(ref(admin,'projects/test.html'),bytes,{contentType:'text/html'}));
  await assertFails(deleteObject(ref(ordinary,'profile/test.png')));
  await assertSucceeds(deleteObject(ref(admin,'profile/test.png')));
});

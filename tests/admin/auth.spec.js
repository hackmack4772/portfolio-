import { test, expect } from '@playwright/test';
import { createRequire } from 'node:module';
const require=createRequire(new URL('../../functions/package.json',import.meta.url));
const {initializeApp,deleteApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
let app, adminEmail, regularEmail;
const password='Local-emulator-only-123!';
test.beforeAll(async()=>{
  // Refuse to run against a production service.
  process.env.FIREBASE_AUTH_EMULATOR_HOST='127.0.0.1:9099';
  process.env.FIRESTORE_EMULATOR_HOST='127.0.0.1:8080';
  app=initializeApp({projectId:'demo-portfolio'},'integration-tests');
  const auth=getAuth(app);
  const suffix=Date.now();
  adminEmail=`admin-${suffix}@example.test`;
  regularEmail=`regular-${suffix}@example.test`;
  const owner=await auth.createUser({email:adminEmail,password});
  await auth.setCustomUserClaims(owner.uid,{admin:true});
  await auth.createUser({email:regularEmail,password});
  await getFirestore(app).doc('content/about').set({name:'Emulator test profile',experience:[],education:[],skills:[]});
});
test.afterAll(async()=>{if(app)await deleteApp(app)});
async function signIn(page,email){
  await page.goto('/admin');
  await page.getByLabel('Admin Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button',{name:'Access Dashboard'}).click();
}
test('ordinary authenticated user is denied dashboard',async({page})=>{
  await signIn(page,regularEmail);
  await expect(page.getByRole('heading',{name:'Administrator access required'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Sign out'})).toBeVisible();
});
test('administrator can access sections, edit local test bio and sign out',async({page})=>{
  await signIn(page,adminEmail);
  await expect(page).toHaveURL(/\/admin\/dashboard/);
  await expect(page.getByRole('heading',{name:'PORTFOLIO MANAGER',level:1,exact:true})).toBeVisible();
  const name=page.getByLabel('Full Display Name');
  await expect(name).toHaveValue('Emulator test profile');
  await name.fill('Emulator test updated');
  await page.getByRole('button',{name:'Save Profile',exact:true}).click();
  await expect(page.getByText('Bio & personal details updated successfully!')).toBeVisible();
  const snap=await getFirestore(app).doc('content/about').get();
  expect(snap.data().name).toBe('Emulator test updated');
  for(const section of ['Skills','Projects','Contact details','Admin colours']){
    await page.getByRole('navigation',{name:'Admin sections'}).getByRole('button',{name:section,exact:true}).click();
    await expect(page.getByRole('navigation',{name:'Admin sections'}).getByRole('button',{name:section,exact:true})).toHaveAttribute('aria-current','page');
  }
  await page.getByRole('button',{name:'Sign out',exact:true}).click();
  await expect(page.getByRole('heading',{name:'ADMIN PORTAL'})).toBeVisible();
});

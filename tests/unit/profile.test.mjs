import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeProfile } from '../../src/data/mergeProfile.js';
import { PROFILE } from '../../src/data/profile.js';
test('missing, empty and malformed CMS data retain canonical public content', () => {
  for (const data of [null, {}, { about: { name: null, experience: 'invalid' }, projects: [], skills: [null, {}], contact: { socialLinks: null } }]) {
    const result = mergeProfile(data);
    assert.equal(result.about.name, PROFILE.about.name);
    assert.equal(result.projects.length, PROFILE.projects.length);
    assert.equal(result.skills.length, PROFILE.skills.length);
    assert.equal(result.contact.socialLinks.github, PROFILE.contact.socialLinks.github);
  }
});
test('valid changes replace canonical fields while unrelated fields remain', () => {
  const result = mergeProfile({ about: { name: 'Test Engineer' }, projects: [{ title: 'Test project' }] });
  assert.equal(result.about.name, 'Test Engineer');
  assert.equal(result.projects[0].title, 'Test project');
  assert.equal(result.contact.email, PROFILE.contact.email);
});

test('legacy profile upgrades preserve other records and can be reapplied to cached data', () => {
  const company = 'Shine Dezign Infonet';
  const current = { ...PROFILE.about.experience[0], description: 'Current CMS description' };
  const old = { company, position: 'Full Stack Developer', location: 'Mohali', period: 'Sep 2022 - Sep 2025' };
  const projects = PROFILE.projects.filter(p => p.title !== 'Enterprise PWA migration')
    .map(p => ({ ...p, title: p.title.replace('Syki - Anonymous', 'Sykii - Anonymous'), description: 'CMS edit' }));
  const skills = PROFILE.skills.filter(s => !['JavaScript', 'React Native', 'Keycloak', 'Jest'].includes(s.name));
  const result = mergeProfile({ about: { experience: [current, old] }, projects, skills });
  assert.deepEqual(result.about.experience, [current, ...PROFILE.about.experience.slice(1)]);
  assert.deepEqual(result.projects.map(p => p.title), PROFILE.projects.map(p => p.title));
  assert.equal(result.projects.find(p => p.title.startsWith('Syki - Anonymous')).description, 'CMS edit');
  assert.deepEqual(new Set(result.skills.map(s => s.name)), new Set(PROFILE.skills.map(s => s.name)));
  assert.deepEqual(mergeProfile(result), result);
  const custom = { ...PROFILE.about.experience[2], location: 'Mohali', description: 'Updated internship' };
  const partial = mergeProfile({ about: { experience: [old, custom] }, skills: [{name:'Custom'}] });
  assert.deepEqual(partial.about.experience, [PROFILE.about.experience[1], {...custom, location:'Chandigarh, India'}]);
  assert.deepEqual(partial.skills, [{name:'Custom'}]);
});

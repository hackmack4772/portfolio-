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

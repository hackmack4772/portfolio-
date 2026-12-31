import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateExperience, experienceBio } from '../../src/utils/experience.js';
import { SUMMARY } from '../../src/data/profile.js';

test('experience includes the internship and advances on calendar anniversaries', () => {
  for (const [day, expected] of [
    ['2022-09-25', '0+'], ['2026-09-25', '3+'], ['2026-09-26', '4+'],
    ['2026-12-31', '4+'], ['2027-01-01', '4+'], ['2027-09-26', '5+'],
  ]) {
    assert.equal(calculateExperience(undefined, new Date(day)).displayYears, expected);
  }
});

test('the canonical and CMS summaries use total years without changing unrelated numbers', () => {
  assert.ok(SUMMARY.startsWith('Software Engineer with ' + calculateExperience().displayYears + ' years of experience'));
  const old = 'Software Engineer with 3+ years of full-time experience building APIs for 2 years.';
  const expected = 'Software Engineer with 4+ years of experience building APIs for 2 years.';
  assert.equal(experienceBio(old, '4+'), expected);
  assert.equal(experienceBio(expected, '4+'), expected);
});

// Total engineering experience includes the internship at Shine Dezign.
// The career timeline separately records the January 2023 full-time conversion.
export const START_DATE = "2022-09-26";

export function calculateExperience(start = START_DATE, today = new Date()) {
  const first = new Date(start);
  let years = today.getUTCFullYear() - first.getUTCFullYear();
  const anniversary = new Date(first);
  anniversary.setUTCFullYear(today.getUTCFullYear());
  if (today < anniversary) years--;
  const yearsInt = Math.max(0, years);
  return { yearsInt, displayYears: `${yearsInt}+` };
}

// Older CMS bios may still contain a fixed number or the previous full-time label.
export function experienceBio(description, years) {
  return description.replace(
    /^(Software Engineer|Full Stack Developer) with (?:nearly )?\d+\+? years\b(?: of (?:full-time )?experience)?/i,
    `$1 with ${years} years of experience`,
  );
}

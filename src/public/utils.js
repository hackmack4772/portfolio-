import pdf from "../Assets/resume.pdf";
export const text = (value, fallback = "") =>
  typeof value === "string" ? value : fallback;
export const plain = (value) =>
  text(value)
    .replace(/<[^>]*>/g, "")
    .trim();
export const safeURL = (value) => {
  try {
    const u = new URL(text(value));
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
};
export const techs = (value) =>
  Array.isArray(value)
    ? value.filter((t) => typeof t === "string")
    : typeof value === "string"
      ? value
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];
export const emailURL = (email) =>
  /^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(text(email))
    ? `mailto:${email}`
    : "mailto:loneaamir6@gmail.com";
export const localResume = pdf;

export const dateValue = (value) => {
  if (value && typeof value.toDate === "function")
    return value.toDate().getTime() || 0;
  if (
    value &&
    typeof value === "object" &&
    Number.isFinite(value.seconds ?? value._seconds)
  )
    return (value.seconds ?? value._seconds) * 1000;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
};

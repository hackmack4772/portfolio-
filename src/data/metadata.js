import { PROFILE, SOCIAL } from "./profile.js";
import { award, languages } from "./recognition.js";

export const SITE = "https://hackmack.vercel.app";
export const META = {
  "/": {
    title: "Aamir Saleem Lone | Backend & Full-Stack Engineer",
    description:
      "Software Engineer at Comviva building enterprise loyalty platforms, APIs and distributed systems with Node.js, React, TypeScript, PostgreSQL, Kafka and Redis.",
  },
  "/about": {
    pageType: "ProfilePage",
    title: "About | Aamir Saleem Lone",
    description:
      "Engineering experience, technical background and career history of Aamir Saleem Lone, Software Engineer in Bengaluru.",
  },
  "/projects": {
    pageType: "CollectionPage",
    title: "Projects | Aamir Saleem Lone",
    description:
      "Explore software engineering work in enterprise loyalty, real-time streaming, healthcare, CRM and mobile applications.",
  },
  "/live-streaming": {
    articleTitle: "Bringing live video closer to real time",
    image: { path: "/social/live-streaming.jpg", alt: "RTMP ingest, Nginx and HLS delivery, React playback, and a reported 20% latency reduction." },
    title: "Live streaming with Nginx and React | Aamir Saleem Lone",
    description: "Follow a live broadcast from RTMP through Nginx and HLS to React. Explore the playback trade-offs behind a 20% latency reduction at Shine Dezign.",
  },
  "/api-access": {
    articleTitle: "Making access checks repeatable across ~90 APIs",
    image: { path: "/social/api-access.jpg", alt: "Request, policy, and verification flow for authorization checks across roughly 90 APIs." },
    title: "Testing permissions across 90 APIs | Aamir Saleem Lone",
    description: "How I automated role-based access checks across roughly 90 loyalty APIs. Try a simulated campaign approval and see which test catches a missing check.",
  },
  "/recruiter": {
    pageType: "ProfilePage",
    image: { path: "/social/recruiter.jpg", alt: "Aamir Saleem Lone, backend and full-stack engineer, with selected engineering impact metrics." },
    title: "Recruiter overview | Aamir Saleem Lone",
    description: "Aamir’s experience, platform engineering highlights, core skills, contact information and downloadable résumé.",
  },
  "/resume": {
    title: "Resume | Aamir Saleem Lone",
    description:
      "View or download the professional résumé of Aamir Saleem Lone, software engineer specialising in backend and full-stack development.",
  },
  "/education": {
    title: "Education | Aamir Saleem Lone",
    description:
      "Academic qualifications and technical learning of Aamir Saleem Lone, MCA and BCA.",
  },
  "/contact": {
    pageType: "ContactPage",
    title: "Contact | Aamir Saleem Lone",
    description:
      "Contact Aamir Saleem Lone about software engineering roles and collaborations.",
  },
};

const defaultImage = {
  path: "/cyber/social-preview-hacker.jpg",
  alt: "Aamir Saleem Lone — backend and full-stack engineer",
};
export const INDEXABLE_ROUTES = Object.keys(META);

function structuredData(route, meta, canonical, image) {
  const personId = SITE + "/#person";
  const websiteId = SITE + "/#website";
  const pageId = canonical + "#webpage";
  const person = {
    "@type": "Person",
    "@id": personId,
    name: PROFILE.about.name,
    alternateName: "hackmack",
    url: SITE + "/",
    image: SITE + "/cyber/aamir-white-shirt-640.webp",
    jobTitle: PROFILE.about.title,
    description: META["/"].description,
    worksFor: { "@type": "Organization", name: "Comviva", url: "https://www.comviva.com/" },
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    award: award + ", Comviva, Q1 FY27",
    knowsLanguage: languages.map(([language]) => language),
    knowsAbout: PROFILE.skills.map(skill => skill.name),
    alumniOf: PROFILE.about.education.map(item => ({ "@type": "CollegeOrUniversity", name: item.institution })),
    hasCredential: PROFILE.about.education.map(item => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: item.degree,
      recognizedBy: { "@type": "CollegeOrUniversity", name: item.institution },
    })),
    sameAs: Object.values(SOCIAL),
  };
  const website = {
    "@type": "WebSite", "@id": websiteId, name: "Hackmack",
    alternateName: "Aamir Saleem Lone Portfolio", url: SITE + "/",
    author: { "@id": personId }, inLanguage: "en",
  };
  const page = {
    "@type": meta.pageType || "WebPage", "@id": pageId, url: canonical,
    name: meta.title, description: meta.description, isPartOf: { "@id": websiteId },
    about: { "@id": personId }, inLanguage: "en",
    primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
  };
  if (meta.pageType === "ProfilePage") page.mainEntity = { "@id": personId };
  if (route === "/projects") page.hasPart = INDEXABLE_ROUTES.filter(path => META[path].articleTitle).map(path => ({
    "@type": "Article", headline: META[path].articleTitle, url: SITE + path, author: { "@id": personId },
  }));
  const graph = [person, website, page];
  if (meta.articleTitle) {
    const articleId = canonical + "#article";
    page.mainEntity = { "@id": articleId };
    graph.push({
      "@type": "Article", "@id": articleId, headline: meta.articleTitle,
      description: meta.description, url: canonical, image,
      author: { "@id": personId }, mainEntityOfPage: { "@id": pageId },
      isPartOf: { "@id": websiteId }, inLanguage: "en",
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// One source of truth for static HTML, client navigation and the sitemap.
export function getPageSEO(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const route = normalized === "/home" ? "/" : normalized;
  const indexable = Object.hasOwn(META, route);
  const admin = route === "/admin" || route.startsWith("/admin/");
  const meta = indexable ? META[route] : admin
    ? { title: "Portfolio Admin", description: "Private portfolio management." }
    : { title: "Page not found | Aamir Saleem Lone", description: "This page does not exist." };
  const canonical = SITE + (indexable ? route : admin ? "/admin" : "/404");
  const selectedImage = meta.image || defaultImage;
  const image = SITE + selectedImage.path;
  const tags = {
    description: meta.description,
    robots: indexable ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" : "noindex, follow",
    "og:type": meta.articleTitle ? "article" : "website",
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": canonical,
    "og:image": image,
    "og:image:type": "image/jpeg",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": selectedImage.alt,
    "twitter:title": meta.title,
    "twitter:description": meta.description,
    "twitter:image": image,
    "twitter:image:alt": selectedImage.alt,
  };
  return { title: meta.title, canonical, tags, image, indexable,
    schema: indexable ? structuredData(route, meta, canonical, image) : null };
}

export function sitemapXML() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    INDEXABLE_ROUTES.map(route => `  <url><loc>${SITE + route}</loc></url>`).join("\n") +
    "\n</urlset>\n";
}

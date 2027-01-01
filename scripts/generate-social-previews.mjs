// Regenerate the three social JPEGs with Inkscape and ImageMagick installed.
// They are committed assets: npm run build does not require either program.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = "public/social";
mkdirSync(out, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), "hackmack-social-"));
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

function flow(nodes, metric, caption) {
  const step = 82;
  return `<rect x="744" y="134" width="390" height="390" rx="26" fill="#101827" stroke="#2a4058"/>
    <path d="M790 185V${185 + step * (nodes.length - 1)}" stroke="#65e7e9" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 6"/>
    ${nodes.map(([label, sub], index) => {
      const y = 185 + step * index;
      return `<circle cx="790" cy="${y}" r="14" fill="#0d2630" stroke="#68e8e8" stroke-width="2"/>
        <circle cx="790" cy="${y}" r="4" fill="#68e8e8"/>
        <text x="825" y="${y - 3}" font-size="23" font-weight="700" fill="#ecf4ff">${escape(label)}</text>
        <text x="825" y="${y + 21}" font-size="17" fill="#a8b5cc">${escape(sub)}</text>`;
    }).join("")}
    <path d="M772 438H1106" stroke="#2f4156"/>
    <text x="775" y="480" font-size="37" font-weight="700" fill="#68e8e8">${escape(metric)}</text>
    <text x="775" y="504" font-size="16" fill="#a8b5cc">${escape(caption)}</text>`;
}

const designs = [
  {
    file: "api-access.jpg", label: "ENGINEERING CASE STUDY  /  AUTHORIZATION",
    title: ["Testing permissions", "across ~90 APIs"],
    copy: ["Repeatable access checks for", "distributed loyalty services."],
    graphic: flow([["Request", "Role + operation + club"], ["Policy", "Permission decision"], ["Verify", "Expected vs. observed"]], "~90 APIs", "RBAC verification scope"),
  },
  {
    file: "live-streaming.jpg", label: "ENGINEERING CASE STUDY  /  REAL TIME",
    title: ["Live streaming", "with Nginx & React"],
    copy: ["From RTMP ingest to HLS delivery", "and playback in the browser."],
    graphic: flow([["RTMP", "Broadcast ingest"], ["Nginx / HLS", "Package and deliver"], ["React", "Browser playback"]], "20%", "Reported latency reduction"),
  },
  {
    file: "recruiter.jpg", label: "PROFESSIONAL OVERVIEW",
    title: ["Aamir Saleem", "Lone"],
    copy: ["Backend & Full-Stack Engineer", "Enterprise platforms · API security"],
    graphic: `<rect x="744" y="134" width="390" height="390" rx="26" fill="#101827" stroke="#2a4058"/>
      ${[["1M+", "Users served by platform"], ["~90", "APIs covered by RBAC"], ["20%", "Streaming latency reduction"]].map(([metric, label], i) => `<text x="784" y="${206 + i * 110}" font-size="46" fill="#68e8e8" font-weight="700">${metric}</text><text x="784" y="${238 + i * 110}" font-size="19" fill="#a8b5cc">${label}</text>${i < 2 ? `<path d="M784 ${259 + i * 110}H1094" stroke="#2f4156"/>` : ""}`).join("")}`,
  },
];

function render(d) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="light" cx="87%" cy="44%" r="66%"><stop stop-color="#132c40"/><stop offset="1" stop-color="#070b14"/></radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#7ddce8" opacity=".12"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#light)"/>
  <rect x="680" width="520" height="630" fill="url(#dots)"/>
  <rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#2b4058"/>
  <path d="M65 100H1135M65 550H1135" stroke="#2a4058"/>
  <g font-family="Space Grotesk, sans-serif">
    <text x="65" y="75" font-size="21" fill="#68e8e8" font-weight="700">[ &gt;_ HACKMACK ]</text>
    <text x="65" y="151" font-size="17" fill="#b5a5ff" font-weight="700" letter-spacing="1.1">${escape(d.label)}</text>
    <text x="65" y="248" font-size="60" font-weight="700" fill="#eff4ff">${escape(d.title[0])}</text>
    <text x="65" y="319" font-size="60" font-weight="700" fill="#eff4ff">${escape(d.title[1])}</text>
    <rect x="65" y="356" width="64" height="4" rx="2" fill="#68e8e8"/>
    <text x="65" y="409" font-size="27" fill="#a8b5cc">${escape(d.copy[0])}</text>
    <text x="65" y="446" font-size="27" fill="#a8b5cc">${escape(d.copy[1])}</text>
    ${d.graphic}
    <text x="65" y="578" font-size="19" font-weight="700" fill="#eff4ff">Aamir Saleem Lone</text>
    <text x="1135" y="578" font-size="18" text-anchor="end" fill="#a8b5cc">hackmack.vercel.app</text>
  </g>
</svg>`;
}
try {
  for (const design of designs) {
    const svg = join(scratch, design.file + ".svg");
    const png = join(scratch, design.file + ".png");
    writeFileSync(svg, render(design));
    execFileSync("inkscape", [svg, "--export-filename=" + png], { stdio: "ignore" });
    execFileSync("magick", [png, "-background", "#070b14", "-alpha", "remove", "-alpha", "off", "-strip", "-quality", "89", join(out, design.file)]);
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

import { ProjectPreview } from "./ProjectPreview";
import { OrbitMark } from "./OrbitMark";
import { findStudy } from "./caseStudies";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  ArrowRight,
  Download, Server, Monitor, Database, ShieldCheck, Container, CodeXml,
} from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import {
  text,
  plain,
  safeURL,
  techs,
  emailURL,
  localResume as pdf,
} from "./utils";
export function Button({ to, href, children, secondary = false, ...props }) {
  const cls = `p-button${secondary ? " p-button-secondary" : ""}`;
  return to ? (
    <Link to={to} className={cls} {...props}>
      {children}
    </Link>
  ) : href ? (
    <a href={href} className={cls} {...props}>
      {children}
    </a>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
export function ResumeButton({ secondary = false }) {
  return (
    <Button
      href={pdf}
      secondary={secondary}
      download="Aamir_Saleem_Lone_Resume.pdf"
    >
      <Download size={17} /> Download résumé
    </Button>
  );
}
export function SectionHeading({ title, description, eyebrow }) {
  return (
    <div className="p-section-heading">
      {eyebrow && <p className="p-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function PageHeading({ title, description, eyebrow }) {
  return (
    <div className="p-page-heading">
      <OrbitMark chapter={eyebrow} />
      {eyebrow && <p className="p-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
export function SocialLinks({ extended = false, recruiter = false }) {
  const { contact } = usePortfolio();
  const github = safeURL(contact.socialLinks.github),
    linkedin = safeURL(contact.socialLinks.linkedin);
  return (
    <div className="p-socials">
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer">
          <Github size={18} /> GitHub <ArrowUpRight size={14} />
        </a>
      )}
      {linkedin && (
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
        </a>
      )}
      {recruiter && <Link className="p-brief-link" to="/recruiter">Recruiter overview <ArrowUpRight size={14} /></Link>}
      {extended && safeURL(contact.socialLinks.twitter) && <a href={safeURL(contact.socialLinks.twitter)} target="_blank" rel="noopener noreferrer"><Twitter size={18}/> X <ArrowUpRight size={14}/></a>}
      {extended && safeURL(contact.socialLinks.instagram) && <a href={safeURL(contact.socialLinks.instagram)} target="_blank" rel="noopener noreferrer"><Instagram size={18}/> Instagram <ArrowUpRight size={14}/></a>}
      <a href={emailURL(contact.email)}>
        <Mail size={18} /> Email
      </a>
    </div>
  );
}
const skillIcons = {
  Backend: Server, Frontend: Monitor, "Data & Messaging": Database,
  "Security & Real-Time": ShieldCheck, "DevOps & Practice": Container,
};
export function SkillGroups() {
  const { skills } = usePortfolio();
  const grouped = new Map();
  for (const skill of skills) {
    if (!text(skill.name)) continue;
    const group = text(skill.category, "Other");
    if (!grouped.has(group)) grouped.set(group, []);
    grouped.get(group).push(skill.name);
  }
  return (
    <div className="p-skill-grid">
      {[...grouped].map(([group, names]) => {
        const Icon = skillIcons[group] ?? CodeXml;
        return <section className="p-card p-skill-group" key={group}>
          <div className="p-skill-group-head"><Icon size={23} aria-hidden="true"/><h3>{group}</h3></div>
          <ul className="p-tags">
            {[...new Set(names)].map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>;
      })}
    </div>
  );
}
export function ExperienceList() {
  const { about } = usePortfolio();
  return (
    <div className="p-timeline">
      {about.experience.map((job, i) => (
        <article key={`${job.company}-${i}`} className="p-timeline-entry">
          <p className="p-meta">
            {text(job.period)} {job.location && `· ${text(job.location)}`}
          </p>
          <div>
            <h3>{text(job.position)}</h3>
            <p className="p-company">{text(job.company)}</p>
            <p>{plain(job.description)}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
export function ProjectCard({ project, onSelect, headingLevel = 3 }) {
  const title = text(project.title, "Untitled project");
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const study = findStudy(title);
  return (
    <article className="p-card p-project">
      <ProjectPreview title={title} />
      <div className="p-project-meta">
        <p className="p-eyebrow p-project-label">{text(project.category, "Engineering")}</p>
        {study && <span className="p-case-badge">Case study</span>}
      </div>
      <Heading>{title}</Heading>
      <p>{study?.headline ?? plain(project.description)}</p>
      <ul className="p-tags">
        {techs(project.technologies)
          .slice(0, 5)
          .map((t) => (
            <li key={t}>{t}</li>
          ))}
      </ul>
      <button
        type="button"
        className="p-text-link"
        onClick={() => onSelect(project)}
      >
        View details{study && <span className="p-visually-hidden"> · Case study</span>} <span className="p-visually-hidden">for {title}</span>
        <ArrowRight size={16} />
      </button>
    </article>
  );
}

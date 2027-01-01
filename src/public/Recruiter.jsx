import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Mail, Printer } from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { SITE } from "../data/metadata";
import { award } from "../data/recognition";
import { CopyEmail, CopyText } from "./CopyEmail";
import { Button, ResumeButton } from "./shared";
import { useExperience } from "./usePortfolioDate";
import { emailURL, safeURL, text } from "./utils";

const impacts = [
  {
    metric: "1M+",
    scope: "Users served by the platform",
    title: "Enterprise loyalty systems",
    detail: "Build campaign, referral and rewards features at Comviva within a platform spanning 15–20 microservices.",
  },
  {
    metric: "~90",
    scope: "APIs covered by RBAC",
    title: "API access control",
    detail: "Designed role-based access and automated authorization checks across interdependent services.",
    path: "/api-access",
    action: "Read the access control case study",
  },
  {
    metric: "20%",
    scope: "Streaming latency reduction",
    title: "Real-time performance",
    detail: "Improved live video delivery with Nginx, RTMP, HLS and React; also reported a 15% backend performance improvement at Shine Dezign.",
    path: "/live-streaming",
    action: "Explore the streaming pipeline",
  },
  {
    metric: "50–100",
    scope: "Screens in migration scope",
    title: "Frontend modernization",
    detail: "Migrated an enterprise PWA from Create React App to React 19 and Vite with TypeScript and consolidated shared styles.",
  },
];

const stack = [
  ["Backend", "Node.js · Express · FeathersJS · GraphQL"],
  ["Frontend", "React · TypeScript · React Native · Vite"],
  ["Data & messaging", "PostgreSQL · MongoDB · Redis · Kafka"],
  ["Security & delivery", "RBAC · Keycloak · Docker · CI/CD"],
];

export function Recruiter() {
  const { about, contact } = usePortfolio();
  const years = useExperience();
  const email = text(contact.email);
  const linkedin = safeURL(contact.socialLinks.linkedin);
  const github = safeURL(contact.socialLinks.github);

  return (
    <article className="p-container p-brief p-recruiter">
      <header className="p-recruiter-header">
        <div>
          <p className="p-eyebrow">Recruiter overview</p>
          <h1>{text(about.name, "Aamir Saleem Lone")}</h1>
          <p className="p-recruiter-role">Backend &amp; Full-Stack Engineer</p>
          <p className="p-recruiter-meta">{contact.address} · {years} years of experience</p>
          <p className="p-recruiter-focus">Secure Node.js APIs, event-driven services and React/TypeScript applications — from system design to production support.</p>
        </div>
        <img className="p-recruiter-portrait" src="/cyber/aamir-white-shirt-640.webp"
          width="640" height="640" alt={`Portrait of ${text(about.name, "Aamir Saleem Lone")}`} decoding="async" />
      </header>
      <div className="p-recruiter-tools">
        <div className="p-actions">
          <Button to="/contact?topic=engineering-role"><Mail size={17} aria-hidden="true" /> Discuss a role</Button>
          <ResumeButton secondary />
          <button type="button" className="p-text-link" onClick={() => window.print()}><Printer size={17} aria-hidden="true" /> Print overview</button>
          <Link className="p-text-link" to="/resume">Full profile <ArrowUpRight size={16}/></Link>
          <CopyText value={SITE + "/recruiter"} label="Copy link" name="Link" />
        </div>
      </div>
      <div className="p-recruiter-contacts">
        <a href={emailURL(email)}><Mail size={17} aria-hidden="true"/>{email}</a>
        <CopyEmail email={email}/>
        {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>}
        {github && <a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>}
        <a className="p-recruiter-site" href={SITE}>{SITE.replace("https://", "")} <ArrowUpRight size={14}/></a>
      </div>

      <div className="p-brief-body">
        <section aria-labelledby="recruiter-impact">
          <h2 id="recruiter-impact">Engineering impact</h2>
          <div className="p-recruiter-impact">
            {impacts.map(({metric, scope, title, detail, path, action}) => (
              <article key={title} className="p-recruiter-impact-item">
                <div className="p-recruiter-metric">
                  <strong>{metric}</strong>
                  <span>{scope}</span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {path && <Link className="p-text-link" to={path}>{action} <ArrowUpRight size={15}/></Link>}
                </div>
              </article>
            ))}
          </div>
          <Link className="p-text-link p-recruiter-all" to="/projects">Explore project case studies <ArrowUpRight size={16}/></Link>
        </section>
        <aside className="p-recruiter-sidebar">
          <section className="p-card">
            <h2>Experience</h2>
            <ol className="p-recruiter-jobs" aria-label="Work experience">
              {about.experience.map(job => <li key={job.company + job.period}>
                <strong>{text(job.position)}</strong>
                <p>{text(job.company)}</p>
                <span>{text(job.period)}{job.location && ` · ${text(job.location)}`}</span>
              </li>)}
            </ol>
            <div className="p-brief-award"><Award size={22} aria-hidden="true"/><div>
              <strong>{award}</strong>
              <p>Comviva · Q1 FY27</p>
            </div></div>
          </section>
          <section className="p-card">
            <h2>Core stack</h2>
            <dl className="p-recruiter-stack">
              {stack.map(([category, technologies]) => <div key={category}>
                <dt>{category}</dt><dd>{technologies}</dd>
              </div>)}
            </dl>
          </section>
          <section className="p-card">
            <h2>Education</h2>
            <ul className="p-recruiter-education">
              {about.education.map(item => <li key={item.degree + item.year}>
                <strong>{text(item.degree)}</strong>
                <span>{text(item.institution)} · {text(item.year)}</span>
              </li>)}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}

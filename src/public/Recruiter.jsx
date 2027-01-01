import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Mail } from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { award } from "../data/recognition";
import { CopyEmail } from "./CopyEmail";
import { ResumeButton } from "./shared";
import { useExperience } from "./usePortfolioDate";
import { emailURL, text } from "./utils";

export function Recruiter() {
  const { about, contact } = usePortfolio();
  const years = useExperience();
  const email = text(contact.email);
  return (
    <div className="p-container p-brief">
      <header>
        <div>
          <p className="p-eyebrow">Recruiter overview</p>
          <h1>{about.name}</h1>
          <p>Full-stack software engineer · {contact.address} · {years} years of experience</p>
        </div>
        <div className="p-actions">
          <ResumeButton />
          <Link className="p-text-link" to="/resume">Full profile <ArrowUpRight size={16}/></Link>
        </div>
      </header>
      <div className="p-brief-body">
        <section>
          <h2>Engineering highlights</h2>
          <ul>
            <li><strong>Loyalty at scale</strong> Built campaign and rewards features at Comviva for a platform serving over one million users across 15–20 microservices.</li>
            <li><strong>API access control</strong> Designed role-based permissions and automated authorization checks for roughly 90 APIs. <Link className="p-text-link" to="/api-access">Read the access control case study <ArrowUpRight size={16}/></Link></li>
            <li><strong>Performance</strong> Improved backend performance by 15% and reduced live streaming latency by 20% at Shine Dezign. <Link className="p-text-link" to="/live-streaming">Explore the streaming pipeline <ArrowUpRight size={16}/></Link></li>
            <li><strong>Frontend modernization</strong> Migrated an enterprise web app from Create React App to React 19 and Vite across 50–100 screens.</li>
          </ul>
          <Link className="p-text-link" to="/projects">Explore project case studies <ArrowUpRight size={16}/></Link>
        </section>
        <aside className="p-card">
          <h2>Experience</h2>
          {about.experience.map(job=><p key={job.company+job.period}>
            <strong>{job.position} · {job.company}</strong>{job.period}
          </p>)}
          <p className="p-brief-award"><Award size={18} aria-hidden="true"/>{award} · Comviva, Q1 FY27</p>
          <h2>Core stack</h2>
          <p>React, TypeScript, Node.js, Express, PostgreSQL, MongoDB, Redis and Kafka</p>
          <div className="p-brief-contact">
            <a href={emailURL(email)}><Mail size={16}/>{email}</a>
            <CopyEmail email={email}/>
          </div>
        </aside>
      </div>
    </div>
  );
}

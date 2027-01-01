import { useId, useState } from "react";
import { ArrowRight, CodeXml, GraduationCap, Server, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectPreview } from "./ProjectPreview";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { plain, text } from "./utils";

import { careerKind, journeyMilestone } from "./career";

const chapters = {
  intern: { Icon: GraduationCap },
  developer: {
    Icon: CodeXml, preview: "Rive Streaming Platform",
    links: [["/live-streaming", "Live streaming case study"], ["/projects?q=Survey", "Survey builder"]],
  },
  engineer: {
    Icon: Server, preview: "Enterprise Loyalty Platform",
    links: [["/api-access", "API authorization case study"], ["/projects?q=Enterprise+PWA+migration", "PWA modernization"]],
  },
  other: { Icon: BriefcaseBusiness },
};

const jobKey = job => [job.company, job.position, job.period].join("|");

export function CareerTimeline() {
  const { about } = usePortfolio();
  const [chosen, setChosen] = useState(null);
  const panel = useId();
  const jobs = [...about.experience].reverse();
  const active = jobs.find(job => jobKey(job) === chosen) ?? jobs.at(-1);
  if (!active) return <p>Work history is being updated.</p>;
  const { Icon, preview, links = [] } = chapters[careerKind(active)];
  const description = plain(active.description);
  const milestone = journeyMilestone(active);
  return (
    <div className="p-career-explorer">
      <ol className="p-career-track" aria-label="Explore career milestones">
        {jobs.map(job => {
          const key = jobKey(job);
          const { Icon: StageIcon } = chapters[careerKind(job)];
          const selected = key === jobKey(active);
          return (
            <li key={key}>
              <button type="button" className="p-career-stage" aria-pressed={selected}
                aria-controls={panel} onClick={() => setChosen(key)}>
                <span className="p-stage-icon"><StageIcon size={23} aria-hidden="true"/></span>
                <span className="p-stage-text">
                  <span className="p-meta">{text(job.period)}</span>
                  <strong>{text(job.position)}</strong>
                  <span>{text(job.company)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <article className="p-career-panel" id={panel} aria-label="Selected career milestone">
        <div className="p-career-visual" aria-hidden="true">
          {preview ? <ProjectPreview title={preview}/> : <Icon size={70} strokeWidth={1.15}/>}
        </div>
        <div className="p-career-content" aria-live="polite">
          <p className="p-eyebrow">{text(active.company)}{active.location && ` · ${text(active.location)}`}</p>
          <h3>{text(active.position)}</h3>
          <p>{milestone}</p>
          {description && description !== milestone &&
            <details key={jobKey(active)} className="p-career-details-toggle">
              <summary>Role details</summary>
              <p>{description}</p>
            </details>}
          <div className="p-career-evidence">
            {links.map(([path, label]) => <Link key={path} to={path} className="p-text-link">{label}<ArrowRight size={16}/></Link>)}
            <Link to="/resume" className="p-text-link">View full work history <ArrowRight size={16}/></Link>
          </div>
        </div>
      </article>
    </div>
  );
}

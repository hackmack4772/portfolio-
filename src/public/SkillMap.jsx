import { useState } from "react";
import { ArrowUpRight, ArrowRight, GitBranch } from "lucide-react";
import { Link } from "react-router-dom";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { techs, text } from "./utils";

const stack = ["React", "Node.js", "Redis", "Kafka", "PostgreSQL", "TypeScript"];
const normalize = name => name.trim().toLowerCase().replace(/^apache |\.js$/g, "");

export function SkillMap({ onSelect }) {
  const { projects } = usePortfolio();
  const [selected, setSelected] = useState(stack[0]);
  const matching = projects.filter(project =>
    techs(project.technologies).some(t => normalize(t) === normalize(selected)),
  );
  const matches = matching.slice(0, 3);

  return (
    <div className="p-map">
      <div className="p-skill-selector">
        <div className="p-skill-map-label"><GitBranch size={18} aria-hidden="true"/><strong>Explore by technology</strong></div>
        <div className="p-stars" role="group" aria-label="Explore projects by technology">
          {stack.map(name => (
            <button key={name} type="button" aria-pressed={selected === name}
              aria-controls="skill-projects" onClick={() => setSelected(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="p-skill-connection" aria-hidden="true"><span/><ArrowRight size={16}/></div>
      </div>
      <div id="skill-projects">
        <div className="p-skill-results-head" role="status" aria-atomic="true">
          <h3>{selected} in practice</h3>
          <span>{matching.length === matches.length ? matching.length : `${matches.length} of ${matching.length}`} {matching.length === 1 ? "project" : "projects"}</span>
        </div>
        {matches.length ? (
          <ul>
            {matches.map(project => (
              <li key={project.id || project.title}>
                <button type="button" onClick={() => onSelect(project)}>
                  <span><small>{text(project.category, "Engineering")}</small>{text(project.title,"Project")}</span>
                  <ArrowUpRight size={17} aria-hidden="true"/>
                </button>
              </li>
            ))}
          </ul>
        ) : <p>No public projects listed for this tool.</p>}
        {matching.length > matches.length && <Link className="p-text-link" to={`/projects?q=${encodeURIComponent(selected)}`}>Search all projects <ArrowRight size={16}/></Link>}
      </div>
    </div>
  );
}

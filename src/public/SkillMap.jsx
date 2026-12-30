import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { techs } from "./utils";

const stack = ["React", "Node.js", "Redis", "Kafka", "PostgreSQL", "TypeScript"];
const normalize = name => name.trim().toLowerCase().replace(/^apache |\.js$/g, "");

export function SkillMap({ onSelect }) {
  const { projects } = usePortfolio();
  const [selected, setSelected] = useState(stack[0]);
  const matches = projects.filter(project =>
    techs(project.technologies).some(t => normalize(t) === normalize(selected)),
  ).slice(0, 3);

  return (
    <div className="p-map">
      <div className="p-stars" role="group" aria-label="Explore projects by technology">
        <svg viewBox="0 0 300 200" aria-hidden="true" fill="none" stroke="currentColor">
          <ellipse cx="150" cy="100" rx="113" ry="77" strokeDasharray="3 6" />
          <path d="M94 34 206 166 M94 166 206 34 M37 100H263" />
          <circle cx="150" cy="100" r="12" />
          <circle cx="150" cy="100" r="4" fill="currentColor" />
        </svg>
        {stack.map(name => (
          <button key={name} aria-pressed={selected === name}
            aria-controls="skill-projects" onClick={() => setSelected(name)}>
            {name}
          </button>
        ))}
      </div>
      <div id="skill-projects">
        <p className="p-eyebrow" role="status" aria-atomic="true">
          {selected} in practice
          <span className="p-visually-hidden"> · {matches.length} {matches.length === 1 ? "project" : "projects"} shown</span>
        </p>
        {matches.length ? (
          <ul>
            {matches.map(project => (
              <li key={project.id || project.title}>
                <button onClick={() => onSelect(project)}>
                  {project.title} <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : <p>No public projects listed for this tool.</p>}
      </div>
    </div>
  );
}

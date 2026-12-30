import { Award, ArrowUpRight } from "lucide-react";
import { SOCIAL } from "../data/profile";
import { award, courses, languages } from "../data/recognition";
import { SectionHeading } from "./shared";

export function Recognition({compact = false}) {
  return (
    <aside className="p-recognition" aria-label="Recognition at Comviva">
      <Award size={30} aria-hidden="true" />
      <div>
        <p className="p-eyebrow">Comviva · Consumer Value Solutions · Q1 FY27</p>
        <h3>{award}</h3>
        {!compact && <p>Comviva also recognized my progress in Passion &amp; Energy with a Certificate of Appreciation for Competency Acquisition.</p>}
      </div>
      <a className="p-text-link" href={SOCIAL.linkedin} rel="noopener noreferrer" target="_blank">
        LinkedIn profile <ArrowUpRight size={16}/>
      </a>
    </aside>
  );
}

export function Credentials({spoken = false}) {
  const items = spoken ? languages : courses;
  return (
    <section className="p-section">
      <SectionHeading title={spoken ? "Languages" : "Course certificates"} eyebrow={spoken ? undefined : "Udemy"} />
      <dl className="p-credentials">
        {items.map(([name, value])=>(
          <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}

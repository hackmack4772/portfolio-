import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SITE } from "../data/metadata";
import { AccessCheck } from "./AccessCheck";
import { CopyText } from "./CopyEmail";
import { findStudy } from "./caseStudies";

const study = findStudy("Enterprise Loyalty Platform");

export function AccessStudy() {
  return (
    <article className="p-container p-brief p-access-study">
      <div className="p-study-links">
        <Link className="p-text-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
        <CopyText value={SITE + study.path} label="Copy link" name="Link" />
      </div>
      <header>
        <div>
          <p className="p-eyebrow">Case study · Enterprise loyalty · Aamir Saleem Lone</p>
          <h1>{study.headline}</h1>
          <p>{study.outcome}</p>
        </div>
      </header>
      <section>
        <h2>When a successful request hides a bug</h2>
        <p>Imagine a campaign editor who can change a draft but needs a colleague to approve it.
          If the service skips its permission check, the approver still gets a successful response.
          The bug only shows up when someone without approval rights tries the same action.</p>
        <p>Try removing the check below. Switch between Editor and Approver while the check is missing.</p>
        <div className="p-lab"><AccessCheck /></div>
      </section>
      <section>
        <h2>How I’d review a failed check</h2>
        <ol>
          <li><strong>Confirm the rule.</strong> Check the role, action and club against the intended policy. Keep that expectation independent of the service being tested.</li>
          <li><strong>Compare both directions.</strong> An unexpected 200 can expose a restricted action. An unexpected 403 can block a legitimate workflow.</li>
          <li><strong>Keep the failing example.</strong> Rerun it alongside an allowed request after the fix. Denying every request would otherwise look like a passing test.</li>
        </ol>
        <p>Coverage depends on the cases you choose. A new role or operation needs its own expectations, even if the endpoint already has tests.</p>
      </section>
    </article>
  );
}

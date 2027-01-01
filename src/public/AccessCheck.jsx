import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle, UserRound, ShieldCheck, ShieldOff, Server } from "lucide-react";

// The test fixture and the simulated service make independent decisions.
const cases = {
  Viewer: { expected: 403, reason: "A viewer can read the campaign but cannot approve it." },
  Editor: { expected: 403, reason: "Editing a draft does not grant permission to approve it." },
  Approver: { expected: 200, reason: "The approver has the required permission. The service accepts the request." },
};
const permissions = {
  Viewer: ["read"],
  Editor: ["read", "edit"],
  Approver: ["read", "approve"],
};
const describe = code => code === 200 ? "200 Approved" : "403 Forbidden";

export function AccessCheck() {
  const [role, setRole] = useState("Editor");
  const [missing, setMissing] = useState(false);
  const { expected, reason } = cases[role];
  const observed = missing || permissions[role].includes("approve") ? 200 : 403;
  const passed = expected === observed;
  const Verdict = passed ? CheckCircle2 : XCircle;
  const explanation = !missing ? reason : passed
    ? "This role can already approve. Choose Editor to see why a success test alone can miss a bug."
    : `The service skipped the permission check and accepted the ${role.toLowerCase()}’s request. This test caught the error.`;

  return (
    <div className="p-lab-body p-access">
      <div>
        <h3>Who can approve a campaign?</h3>
        <p>Choose a role to test the same approval request. All roles and responses are simulated.</p>
        <div className="p-switch" role="group" aria-label="Act as">
          {Object.keys(cases).map(name => (
            <button key={name} type="button" aria-pressed={name === role}
              onClick={() => setRole(name)}>{name}</button>
          ))}
        </div>
        <div className="p-lab-canvas p-access-canvas" data-bypass={missing}>
          <ol className="p-flow" aria-label="Simulated permission path">
            <li><span className="p-flow-icon"><UserRound size={25} aria-hidden="true"/></span><span>{role}</span></li>
            <li aria-current="step" data-bypass={missing}><span className="p-flow-icon">{missing ? <ShieldOff size={25} aria-hidden="true"/> : <ShieldCheck size={25} aria-hidden="true"/>}</span><span>{missing ? "Check skipped" : "Policy check"}</span></li>
            <li><span className="p-flow-icon"><Server size={25} aria-hidden="true"/></span><span>Approval API</span></li>
          </ol>
        </div>
        <button type="button" className="p-text-link" onClick={() => setMissing(!missing)}>
          <RotateCcw size={16} aria-hidden="true" />
          {missing ? "Restore permission check" : "Simulate a missing check"}
        </button>
      </div>
      <div className="p-trace" role="status" aria-atomic="true">
        <div className="p-verdict" data-pass={passed}>
          <Verdict size={19} aria-hidden="true" />
          {passed ? "PASS" : "FAIL"} · {role}
        </div>
        <dl>
          <div><dt>Expected</dt><dd>{describe(expected)}</dd></div>
          <div data-mismatch={!passed}><dt>Observed</dt><dd>{describe(observed)}</dd></div>
        </dl>
        <p>{explanation}</p>
      </div>
    </div>
  );
}

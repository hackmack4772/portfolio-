import { useState } from "react";
import { ArrowRight, RotateCcw, Server, Monitor, Database, ShieldCheck } from "lucide-react";
import { Button, SectionHeading } from "./shared";

const experiments = {
  JWT: {
    question: "What happens when three requests expire together?",
    nodes: ["Browser", "API", "Auth server"],
    steps: [
      ["Send requests", 1, "3 × 401", "Three requests share an expired access token. All three receive a 401 response."],
      ["Refresh once", 2, "1 refresh", "The first request starts a refresh. The others wait for the same promise."],
      ["Retry requests", 1, "3 × 200", "A new access token lets each request retry once. A failed refresh would end the session."]
    ]
  },
  Kafka: {
    question: "Can a reward survive a consumer outage?",
    nodes: ["Rewards API", "Kafka", "Consumer"],
    steps: [
      ["Publish event", 1, "Offset 42", "Kafka stores the reward event in a partition while the consumer is offline."],
      ["Resume consumer", 2, "1 credit", "The consumer records the event ID and credits the wallet in one transaction. It stops before committing the offset."],
      ["Replay event", 2, "Still 1 credit", "The same event arrives again. The stored ID prevents a second credit and the consumer commits the next offset."]
    ]
  },
  Redis: {
    question: "When can a request skip the database?",
    nodes: ["API", "Redis", "Database"],
    steps: [
      ["Read balance", 2, "Cache miss", "The key is missing. The API reads 350 points from the database and caches the result for 60 seconds."],
      ["Read again", 1, "Cache hit", "Redis returns 350 points. This request skips the database."],
      ["Advance 60s", 1, "Key expired", "The cached value expires. The next request needs a fresh database read."]
    ]
  },
  RBAC: {
    question: "Who can approve a campaign?",
    nodes: ["User", "Role check", "Campaign"],
    choices: true,
    steps: [
      ["Viewer", 1, "403 Forbidden", "A viewer can read the campaign but lacks permission to approve it."],
      ["Editor", 1, "403 Forbidden", "Editors can change a draft. Approval requires a separate permission."],
      ["Approver", 2, "200 Approved", "This role has approval permission for the campaign’s organization. The API accepts the request."]
    ]
  }
};
const icons = [Monitor, Server, Database];

export function EngineeringLab() {
  const [topic, setTopic] = useState("JWT");
  const [index, setIndex] = useState(-1);
  const { question, nodes, steps, choices } = experiments[topic];
  const [, active = 0, result = "Ready", detail = choices
    ? "Choose a role to try the same approval request."
    : "Run the first step to follow the request through the system."] = steps[index] || [];
  const next = steps[index + 1];
  return (
    <section id="lab" className="p-container p-section">
      <SectionHeading eyebrow="Interactive simulations" title="Engineering lab" />
      <div className="p-lab">
        <div className="p-switch" role="group" aria-label="Choose a simulation">
          {Object.keys(experiments).map(name => (
            <button key={name} aria-pressed={topic === name} onClick={() => {
              if (name !== topic) { setTopic(name); setIndex(-1); }
            }}>{name}</button>
          ))}
        </div>
        <div className="p-lab-body">
          <div>
            <h3>{question}</h3>
            <ol className="p-flow" key={topic + index}>
              {nodes.map((label, i) => {
                const Icon = choices && i === 1 ? ShieldCheck : icons[i];
                return <li key={label} aria-current={i === active ? "step" : undefined}>
                  <Icon size={22} aria-hidden="true" />{label}
                </li>;
              })}
            </ol>
          </div>
          <div className="p-trace">
            <div role="status" aria-atomic="true">
              <strong>{result}</strong>
              <p>{detail}</p>
            </div>
            {choices ? <div className="p-switch" role="group" aria-label="Act as">
              {steps.map(([role], i) => <button key={role} aria-pressed={index === i} onClick={() => setIndex(i)}>{role}</button>)}
            </div> : <div className="p-lab-actions">
              <Button onClick={() => setIndex(next ? index + 1 : -1)}>
                {next ? <>{next[0]} <ArrowRight size={16} /></> : <>Reset <RotateCcw size={16} /></>}
              </Button>
              <span>{index + 1} / {steps.length}</span>
            </div>}
          </div>
        </div>
      </div>
    </section>
  );
}

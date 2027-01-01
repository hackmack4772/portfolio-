import { useState } from "react";
import { ArrowRight, RotateCcw, Server, Monitor, Database, ShieldCheck, KeyRound, Radio, Layers, Activity } from "lucide-react";
import { AccessCheck } from "./AccessCheck";
import { Button, SectionHeading } from "./shared";

const experiments = {
  JWT: {
    question: "What happens when three requests expire together?",
    nodes: ["Browser", "API", "Auth server"], icons: [Monitor, Server, KeyRound],
    steps: [
      ["Send requests", 1, "3 × 401", "Three requests share an expired access token. All three receive a 401 response."],
      ["Refresh once", 2, "1 refresh", "The first request starts a refresh. The others wait for the same promise."],
      ["Retry requests", 1, "3 × 200", "A new access token lets each request retry once. A failed refresh would end the session."]
    ]
  },
  Kafka: {
    question: "Can a reward survive a consumer outage?",
    nodes: ["Rewards API", "Kafka", "Consumer"], icons: [Server, Radio, Layers],
    steps: [
      ["Publish event", 1, "Offset 42", "Kafka stores the reward event in a partition while the consumer is offline."],
      ["Resume consumer", 2, "1 credit", "The consumer records the event ID and credits the wallet in one transaction. It stops before committing the offset."],
      ["Replay event", 2, "Still 1 credit", "The same event arrives again. The stored ID prevents a second credit and the consumer commits the next offset."]
    ]
  },
  Redis: {
    question: "When can a request skip the database?",
    nodes: ["API", "Redis", "Database"], icons: [Server, Layers, Database],
    steps: [
      ["Read balance", 2, "Cache miss", "The key is missing. The API reads 350 points from the database and caches the result for 60 seconds."],
      ["Read again", 1, "Cache hit", "Redis returns 350 points. This request skips the database."],
      ["Advance 60s", 1, "Key expired", "The cached value expires. The next request needs a fresh database read."]
    ]
  },
};
const topics = ["RBAC", ...Object.keys(experiments)];
const topicIcons = { RBAC: ShieldCheck, JWT: KeyRound, Kafka: Radio, Redis: Database };

export function EngineeringLab() {
  const [topic, setTopic] = useState("RBAC");
  return (
    <section id="lab" className="p-container p-section">
      <SectionHeading eyebrow="Interactive simulations" title="Engineering lab" />
      <div className="p-lab p-lab-workbench">
        <div className="p-switch p-lab-tabs" role="group" aria-label="Choose a simulation">
          {topics.map(name => {
            const Icon = topicIcons[name];
            return <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)}>
              <Icon size={19} aria-hidden="true"/>{name}
            </button>;
          })}
        </div>
        {topic === "RBAC" ? <AccessCheck /> : (
          <Walkthrough key={topic} experiment={experiments[topic]} />
        )}
      </div>
    </section>
  );
}

function Walkthrough({ experiment: { question, nodes, steps, icons } }) {
  const [index, setIndex] = useState(-1);
  const [, active = 0, result = "Ready", detail =
    "Run the first step to follow the request through the system."] = steps[index] || [];
  const next = steps[index + 1];
  return (
    <div className="p-lab-body">
      <div>
        <h3>{question}</h3>
        <div className="p-lab-canvas">
          <ol className="p-flow" aria-label="Simulated request path">
            {nodes.map((label, i) => {
              const Icon = icons[i];
              return <li key={label} aria-current={i === active ? "step" : undefined}>
                <span className="p-flow-icon"><Icon size={25} aria-hidden="true"/></span><span>{label}</span>
              </li>;
            })}
          </ol>
        </div>
      </div>
      <div className="p-trace">
        <div role="status" aria-atomic="true" className="p-lab-result">
          <span className="p-lab-result-label"><Activity size={15} aria-hidden="true"/>Simulation result</span>
          <strong>{result}</strong>
          <p>{detail}</p>
        </div>
        <div className="p-lab-actions">
          <Button onClick={() => setIndex(next ? index + 1 : -1)}>
            {next ? <>{next[0]} <ArrowRight size={16} /></> : <>Reset <RotateCcw size={16} /></>}
          </Button>
          <span>{index + 1} / {steps.length}</span>
        </div>
        <div className="p-lab-progress" aria-hidden="true">
          {steps.map((step, i) => <span key={step[0]} data-complete={i <= index}/>)}
        </div>
      </div>
    </div>
  );
}

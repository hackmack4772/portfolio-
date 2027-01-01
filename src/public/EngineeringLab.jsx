import { useState } from "react";
import { ArrowRight, RotateCcw, Server, Monitor, Database } from "lucide-react";
import { AccessCheck } from "./AccessCheck";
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
};
const topics = ["RBAC", ...Object.keys(experiments)];
const icons = [Monitor, Server, Database];

export function EngineeringLab() {
  const [topic, setTopic] = useState("RBAC");
  return (
    <section id="lab" className="p-container p-section">
      <SectionHeading eyebrow="Interactive simulations" title="Engineering lab" />
      <div className="p-lab">
        <div className="p-switch" role="group" aria-label="Choose a simulation">
          {topics.map(name => (
            <button key={name} aria-pressed={topic === name} onClick={() => setTopic(name)}>{name}</button>
          ))}
        </div>
        {topic === "RBAC" ? <AccessCheck /> : (
          <Walkthrough key={topic} experiment={experiments[topic]} />
        )}
      </div>
    </section>
  );
}

function Walkthrough({ experiment: { question, nodes, steps } }) {
  const [index, setIndex] = useState(-1);
  const [, active = 0, result = "Ready", detail =
    "Run the first step to follow the request through the system."] = steps[index] || [];
  const next = steps[index + 1];
  return (
    <div className="p-lab-body">
      <div>
        <h3>{question}</h3>
        <ol className="p-flow" key={index}>
          {nodes.map((label, i) => {
            const Icon = icons[i];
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
        <div className="p-lab-actions">
          <Button onClick={() => setIndex(next ? index + 1 : -1)}>
            {next ? <>{next[0]} <ArrowRight size={16} /></> : <>Reset <RotateCcw size={16} /></>}
          </Button>
          <span>{index + 1} / {steps.length}</span>
        </div>
      </div>
    </div>
  );
}

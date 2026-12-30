import { useState } from "react";

export function CaseStudy({ study }) {
  const [step, setStep] = useState(0);
  return (
    <section className="p-study">
      <h3>{study.headline}</h3>
      <p>{study.challenge}</p>
      <div className="p-study-map">
        <p className="p-eyebrow">Illustrative system flow</p>
        <div className="p-switch" role="group" aria-label="Explore the architecture">
          {study.flow.map(([label], i) => (
            <button key={label} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span aria-hidden="true">0{i+1} </span>{label}
            </button>
          ))}
        </div>
        <p className="p-study-description" role="status">{study.flow[step][1]}</p>
      </div>
      <h3>My contribution</h3>
      <p>{study.outcome}</p>
    </section>
  );
}

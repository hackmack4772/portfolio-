import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Radio, Server, ListVideo, MonitorPlay } from "lucide-react";
import { SITE } from "../data/metadata";
import { CopyText } from "./CopyEmail";
import { findStudy } from "./caseStudies";

const study = findStudy("Rive Streaming Platform");
const stages = [
  [Radio, "RTMP", "Ingest", "The broadcaster sends a continuous feed to Nginx over RTMP. If the encoder falls behind here, every viewer sees that delay."],
  [Server, "Nginx", "Package", "Nginx packages the incoming stream into short media files. With conventional HLS, a segment needs to finish before the player can fetch it."],
  [ListVideo, "HLS", "Deliver", "A playlist lists the latest segments in playback order. The player refreshes the playlist over HTTP to discover new video."],
  [MonitorPlay, "React", "Play", "The player in the React app buffers segments before showing them. A larger buffer absorbs network delays but moves the viewer further behind the broadcast."],
];

export function StreamingStudy() {
  const [step, setStep] = useState(0);
  return (
    <article className="p-container p-brief p-study-page">
      <div className="p-study-links">
        <Link className="p-text-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
        <CopyText value={SITE + study.path} label="Copy link" name="Link" />
      </div>
      <header>
        <div>
          <p className="p-eyebrow">Rive Streaming Platform · Aamir Saleem Lone</p>
          <h1>Bringing live video closer to real time</h1>
          <p>{study.outcome}</p>
        </div>
      </header>
      <section>
        <h2>From broadcaster to browser</h2>
        <p>{study.challenge} Select a stage to see how it affects the viewer’s delay.</p>
        <div className="p-lab p-stream">
          <div role="group" aria-label="Streaming stages">
            {stages.map(([Icon, name, action], i) => (
              <button key={name} type="button" onClick={() => setStep(i)} aria-pressed={step === i}>
                <Icon aria-hidden="true" /><strong>{name}</strong>{action}
              </button>
            ))}
          </div>
          <p role="status" aria-atomic="true"><strong>0{step + 1} / 04 · {stages[step][1]}</strong>{stages[step][3]}</p>
        </div>
      </section>
      <section>
        <h2>How much video should the player hold?</h2>
        <p>Imagine a player keeping three complete segments in reserve. At four seconds each, that’s twelve seconds of video. At two seconds each, it’s six. The player gets closer to live, but it has less time to recover from a slow download and requests files twice as often.</p>
        <p>Those numbers illustrate the trade-off. The 20% figure is the reported project result. To evaluate a change like this, I’d compare a clock in the source video with the same clock on screen and track stalls under the same network conditions.</p>
      </section>
    </article>
  );
}

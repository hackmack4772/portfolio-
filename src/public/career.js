import { plain } from "./utils";

// These public milestone summaries complement the complete résumé entries.
// Unknown CMS roles keep their supplied description.
export function careerKind(job) {
  if (job.company === "Shine Dezign Infonet" && /intern/i.test(job.position)) return "intern";
  if (job.company === "Shine Dezign Infonet" && /developer/i.test(job.position)) return "developer";
  if (job.company === "Comviva" && /engineer/i.test(job.position)) return "engineer";
  return "other";
}
const summaries = {
  intern: "Built testing tools and healthcare features while learning how production applications are developed.",
  developer: "Shipped CRM, healthcare and real-time applications, including an RTMP-to-HLS streaming pipeline.",
  engineer: "Moved into distributed loyalty systems, API authorization, event-driven workflows and frontend modernization.",
};
export function journeyMilestone(job) {
  return summaries[careerKind(job)] ?? plain(job.description);
}

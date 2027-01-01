import {
  ShieldCheck, SlidersHorizontal, MessagesSquare, Zap, Radio,
  HeartPulse, Video, ListChecks, Mail, CodeXml,
} from "lucide-react";

// Concept illustrations only. No screenshots or customer data.
const scenes = [
  [/enterprise loyalty/i, ShieldCheck, "M18 22H59L81 44H120M18 72H59L81 50H120M180 47H218L243 22H282M218 47L243 72H282"],
  [/marketing|admin console/i, SlidersHorizontal, "M18 24H106M18 47H106M18 70H106M194 24H282M194 47H282M194 70H282M44 18V30M82 41V53M55 64V76M241 18V30M212 41V53M260 64V76"],
  [/anonymous/i, MessagesSquare, "M25 22H98V57H60L44 70V57H25ZM40 35H82M40 44H65M202 36H275V71H251V82L235 71H202ZM218 49H260M218 58H245"],
  [/pwa/i, Zap, "M24 30L41 47L24 64M51 30L68 47L51 64M78 30L95 47L78 64M205 30L222 47L205 64M232 30L249 47L232 64M259 30L276 47L259 64"],
  [/streaming/i, Radio, "M18 47H34L40 32L48 63L57 15L66 79L76 28L83 58L90 47H117M183 47H202L208 37L216 58L224 24L232 70L241 16L250 78L258 40L264 47H282"],
  [/healthcare/i, HeartPulse, "M15 47H44L52 35L61 56L69 14L77 78L85 47H117M183 47H213L220 34L229 56L237 14L245 78L253 47H285"],
  [/zoom/i, Video, "M30 19H98V75H30ZM64 19V75M30 47H98M202 19H270V75H202ZM236 19V75M202 47H270"],
  [/survey/i, ListChecks, "M20 30H32V42H20ZM44 36H98M20 55H32V67H20ZM44 61H78M204 72V48H218V72ZM230 72V22H244V72ZM256 72V35H270V72Z"],
  [/crm/i, Mail, "M24 22H72V72H24ZM34 36H61M34 47H61M34 58H51M72 47H117M183 47H222V22H269M222 47V72H269M222 47H269"],
];

export function ProjectPreview({ title }) {
  const [, Icon, path] = scenes.find(([pattern]) => pattern.test(title)) ??
    [null, CodeXml, "M24 47H117M183 47H276"];
  return (
    <div className="p-preview" aria-hidden="true">
      <svg viewBox="0 0 300 94" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d={path} opacity=".55" />
        <circle cx="150" cy="47" r="33" opacity=".35" />
        <circle className="p-dial" cx="150" cy="47" r="38" strokeDasharray="38 9 3 9.69" />
        <Icon x="134" y="31" width="32" height="32" strokeWidth={1.5} />
      </svg>
    </div>
  );
}

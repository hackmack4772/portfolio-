import {
  ArrowRight, ShieldCheck, SlidersHorizontal, MessagesSquare, Zap, Radio,
  HeartPulse, Video, ListChecks, Mail, CodeXml, LockKeyhole, Monitor, Smartphone,
  Database, Check, Play, Users, LayoutGrid, ClipboardList, FileText, Send,
} from "lucide-react";

// Deliberately schematic illustrations of the publicly described work, never
// customer screenshots, real user messages, or fabricated product analytics.
const scenes = [
  { match: /enterprise loyalty/i, kind: "loyalty", tone: "cyan", Icon: ShieldCheck, label: "Access policy" },
  { match: /marketing|admin console/i, kind: "console", tone: "violet", Icon: SlidersHorizontal, label: "Feature controls" },
  { match: /anonymous/i, kind: "mobile", tone: "rose", Icon: MessagesSquare, label: "Anonymous messaging" },
  { match: /pwa/i, kind: "migration", tone: "blue", Icon: Zap, label: "React + Vite" },
  { match: /streaming/i, kind: "stream", tone: "cyan", Icon: Radio, label: "RTMP → HLS" },
  { match: /healthcare/i, kind: "health", tone: "mint", Icon: HeartPulse, label: "Doctor portal" },
  { match: /zoom/i, kind: "meeting", tone: "blue", Icon: Video, label: "Meeting lifecycle" },
  { match: /survey/i, kind: "survey", tone: "amber", Icon: ListChecks, label: "Conditional logic" },
  { match: /crm/i, kind: "crm", tone: "violet", Icon: Mail, label: "Email tracking" },
];

function MiniWindow({ children, className = "" }) {
  return <div className={`p-art-window ${className}`}>
    <div className="p-art-window-bar"><i/><i/><i/><span/></div>
    {children}
  </div>;
}

function Art({ kind, Icon, label }) {
  switch (kind) {
    case "loyalty":
      return <div className="p-art-network">
        <div className="p-art-node"><LockKeyhole size={22}/><span>Request</span></div>
        <span className="p-art-connector"/>
        <div className="p-art-node p-art-policy"><Icon size={36}/><span>Policy</span></div>
        <span className="p-art-connector"/>
        <div className="p-art-branches">
          <div className="p-art-node"><Check size={15}/><span>Allow</span></div>
          <div className="p-art-node"><LockKeyhole size={15}/><span>Deny</span></div>
        </div>
      </div>;
    case "console":
      return <MiniWindow className="p-art-console">
        <div className="p-art-sidebar"><LayoutGrid size={15}/><Users size={15}/><SlidersHorizontal size={15}/></div>
        <div className="p-art-controls"><strong>Feature controls</strong>{["Moderation","Community","Feature flags"].map((s,i)=><div key={s}><span>{s}</span><i className={i !== 1 ? "p-art-switch on" : "p-art-switch"}/></div>)}</div>
      </MiniWindow>;
    case "mobile":
      return <div className="p-art-phones"><div className="p-art-phone p-art-phone-back"><Users size={18}/><span>Contacts</span><i/><i/><i/></div><div className="p-art-phone p-art-phone-front"><MessagesSquare size={20}/><span>Anonymous</span><div className="p-art-message"><i/><i/></div><div className="p-art-message p-art-reply"><i/></div><Send size={14}/></div></div>;
    case "migration":
      return <div className="p-art-migration"><div className="p-art-node"><Monitor size={22}/><span>CRA</span></div><ArrowRight size={24}/><div className="p-art-node p-art-policy"><Zap size={26}/><span>Vite</span></div><ArrowRight size={24}/><div className="p-art-node"><Smartphone size={22}/><span>PWA</span></div></div>;
    case "stream":
      return <MiniWindow className="p-art-media"><div className="p-art-screen"><Play size={27}/><span>HLS</span></div><div className="p-art-segments">{Array.from({length:7},(_,i)=><i key={i}/>)}</div><div className="p-art-pipeline"><span>RTMP</span><ArrowRight size={13}/><span>Nginx</span><ArrowRight size={13}/><span>React</span></div></MiniWindow>;
    case "health":
      return <MiniWindow className="p-art-dashboard"><div className="p-art-dashboard-head"><HeartPulse size={21}/><strong>Doctor portal</strong></div><div className="p-art-tiles"><div><ClipboardList size={21}/><span>Surveys</span></div><div><Users size={21}/><span>Experts</span></div><div><Video size={21}/><span>Events</span></div></div></MiniWindow>;
    case "meeting":
      return <MiniWindow className="p-art-meeting"><div className="p-art-participants">{[1,2,3,4].map(i=><span key={i}><Users size={19}/></span>)}</div><div className="p-art-toolbar"><Video size={14}/><MessagesSquare size={14}/><Radio size={14}/></div></MiniWindow>;
    case "survey":
      return <MiniWindow className="p-art-survey"><div className="p-art-question"><ListChecks size={17}/><strong>Question</strong><i/><i/></div><div className="p-art-rule"><span>IF</span><i/><span>THEN</span></div><div className="p-art-chart">{[37,64,48,90,72].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></MiniWindow>;
    case "crm":
      return <MiniWindow className="p-art-dashboard"><div className="p-art-dashboard-head"><Mail size={19}/><strong>Email tracking</strong></div><div className="p-art-list">{[FileText,Send,Database].map((Item,i)=><div key={i}><Item size={17}/><i/><Check size={13}/></div>)}</div></MiniWindow>;
    default:
      return <div className="p-art-node p-art-policy"><Icon size={36}/><span>{label}</span></div>;
  }
}

export function ProjectPreview({ title }) {
  const scene = scenes.find(({match}) => match.test(title)) ??
    {kind:"generic",tone:"cyan",Icon:CodeXml,label:"Engineering"};
  return (
    <div className={`p-preview p-preview-${scene.kind}`} data-tone={scene.tone} aria-hidden="true">
      <div className="p-preview-art"><Art {...scene}/></div>
    </div>
  );
}

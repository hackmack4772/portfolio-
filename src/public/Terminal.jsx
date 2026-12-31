import { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { useDarkMode } from "../Context/DarkModeContext";
import { experienceBio } from "../utils/experience";
import { useExperience } from "./usePortfolioDate";
import { plain, safeURL, text, techs, localResume, emailURL } from "./utils";

import { findStudy } from "./caseStudies";
import { award } from "../data/recognition";

const routes = { recruiter: "/recruiter", home: "/", about: "/about", projects: "/projects", education: "/education", resume: "/resume", contact: "/contact" };
const shortcuts = ["help", "whoami", "projects", "architecture"];
const completions = [
  ...shortcuts, "skills", "education", "about", "experience", "contact", "stack",
  "awards", "resume", "download resume", "theme", "clear", "exit",
  ...Object.keys(routes).map(name => "goto " + name),
  ...["github", "linkedin", "x", "instagram", "email"].map(name => "open " + name),
];
// Optional console discoveries. Keep the artwork out of the live region’s spoken text.
const prints = {
  orbit: [
    "           .    *",
    "       . - - - .",
    "    .´     .     `.",
    "  /    . - - - .   \u005c",
    " ( --- (  H M  ) --- )",
    "  \u005c    ' - - - '   /",
    "    *.           .´",
    "       ' - - - '",
  ],
  coffee: [
    "       (   (   (",
    "        )   )   )",
    "      .-----------.",
    "      |  >_       |--.",
    "      |  HACKMACK |  )",
    "      |           |--´",
    "       '---------'",
    "    -----------------",
  ],
};
const help = [
  "Tab completes a single match. ↑ and ↓ recall commands.",
  "architecture [n]   Explore a project flow",
  "awards             Recognition at Comviva",
  "download resume    Save the PDF",
  "whoami         Name, role and experience",
  "about          Professional overview",
  "skills         Technical toolkit",
  "projects [n]   Project archive or details",
  "experience     Career history",
  "education      Academic background",
  "contact        Contact information",
  "stack          Core technologies",
  "goto <page>    Open a portfolio page",
  "open <social>  Open GitHub, LinkedIn, X or Instagram",
  "resume         Open résumé",
  "theme          Toggle light/dark",
  "clear / exit   Clear or close the terminal",
].join("\n");

export default function PortfolioTerminal({ onClose }) {
  const { about, contact, skills, projects } = usePortfolio();
  const { toggleDarkMode } = useDarkMode();
  const years = useExperience();
  const navigate = useNavigate();
  const ref = useRef(null);
  const input = useRef(null);
  const output = useRef(null);
  const [command, setCommand] = useState("");
  const prefix = command.trimStart().toLowerCase();
  const matches = prefix ? completions.filter(item => item.startsWith(prefix)) : [];
  const suggestions = matches.length ? matches.slice(0, 4) : shortcuts;
  const draft = useRef("");
  const [history, setHistory] = useState([]);
  const [position, setPosition] = useState(0);
  const [lines, setLines] = useState([{ command: "", result: "HACKMACK // PORTFOLIO CONSOLE\nType help to explore. Press Tab to complete a single match. Only portfolio commands are available." }]);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    input.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      queueMicrotask(() => trigger?.isConnected && trigger.focus({ preventScroll: true }));
    };
  }, []);
  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [lines]);
  function run(raw) {
    const value = raw.trim().slice(0, 200);
    if (!value) return;
    const [verb, ...args] = value.split(/\s+/);
    const name = verb.toLowerCase();
    setHistory(prev => [...prev, value].slice(-50));
    setPosition(0);
    draft.current = "";
    setCommand("");
    let result, art;
    switch (name) {
      case "help": result = help; break;
      case "banner": result = "H A C K M A C K   /   P O R T F O L I O\nTwo signals detected. Try orbit or coffee."; break;
      case "orbit":
      case "coffee":
        art = prints[name].join("\n");
        result = name === "orbit"
          ? "Hackmack in orbit. Signal received in Bengaluru."
          : "Coffee break. The build can wait.";
        break;
      case "whoami": result = [text(about.name), text(about.title, "Software Engineer"), years + " years of experience", text(contact.address)].join("\n"); break;
      case "about": result = experienceBio(plain(about.description), years); break;
      case "skills": result = skills.filter(s => !args.length || text(s.category).toLowerCase().includes(args.join(" ").toLowerCase())).map(s => text(s.name)).filter(Boolean).join(" · ") || "No matching skills."; break;
      case "stack": result = "Node.js · TypeScript · React · PostgreSQL · Kafka · Redis"; break;
      case "projects": {
        const n = Number(args[0]);
        const p = projects[n - 1];
        result = args.length ? (p ? [p.title, plain(p.description), techs(p.technologies).join(" · ")].join("\n") : "Choose a valid project number.") : projects.map((item, i) => `${i+1}. ${text(item.title)}`).join("\n");
        break;
      }
      case "awards": result = award + " · Comviva · Q1 FY27\nCertificate of Appreciation · Passion & Energy, Comviva"; break;
      case "architecture": {
        const available = projects.map((project, index) => ({
          project, number: index + 1, study: findStudy(project.title)
        })).filter(item => item.study);
        const choice = args.length ? available.find(item => item.number === Number(args[0])) : available[0];
        const menu = available.map(item => "architecture " + item.number + " · " + item.project.title);
        result = [
          ...(choice ? [
            choice.project.title + " — illustrative flow",
            choice.study.flow.map(([label]) => label).join(" → "),
            choice.study.outcome,
          ] : ["No walkthrough available for this selection."]),
          ...menu,
        ].join("\n");
        break;
      }
      case "download": {
        if (args.join(" ").toLowerCase() !== "resume") { result = "Try download resume"; break; }
        const link = document.createElement("a");
        link.href = localResume;
        link.download = "Aamir_Saleem_Lone_Resume.pdf";
        link.click();
        result = "Résumé download requested.";
        break;
      }
      case "experience": result = about.experience.map(e => [e.position, e.company, e.period].filter(Boolean).join(" · ")).join("\n"); break;
      case "education": result = about.education.map(e => [e.degree, e.institution, e.year].filter(Boolean).join(" · ")).join("\n"); break;
      case "contact": result = [text(contact.email), text(contact.address)].join("\n"); break;
      case "goto": {
        const route=Object.hasOwn(routes,args[0]) ? routes[args[0]] : null;
        if (!route) { result = "Available pages: " + Object.keys(routes).join(", "); break; }
        onClose(); navigate(route); return;
      }
      case "resume": window.open(localResume, "_blank", "noopener,noreferrer"); result = "Résumé opened."; break;
      case "open": {
        const key = args[0] === "x" ? "twitter" : args[0];
        if(key === "email") { window.location.href = emailURL(contact.email); result = "Opening email client."; break; }
        const url = ["github", "linkedin", "twitter", "instagram"].includes(key) ? safeURL(contact.socialLinks[key]) : null;
        if(!url) { result="Available: github, linkedin, twitter, instagram, email"; break; }
        window.open(url, "_blank", "noopener,noreferrer"); result = "Opened " + key; break;
      }
      case "theme": toggleDarkMode(); result = "Theme switched."; break;
      case "date": result = new Date().toLocaleString(); break;
      case "echo": result = args.join(" "); break;
      case "clear": setLines([]); return;
      case "exit": onClose(); return;
      default: result = "Unknown command. Type help for available commands.";
    }
    setLines(prev => [...prev, {command:value,art,result: result || "No data available."}].slice(-40));
  }
  return (
    <dialog className="p-dialog p-terminal-dialog" ref={ref} aria-labelledby="portfolio-terminal-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e=>{ if(e.target===ref.current)onClose(); }}>
      <div className="p-terminal-surface">
        <header className="p-terminal-bar">
          <span className="p-terminal-lights" aria-hidden="true"><i/><i/><i/></span>
          <h2 id="portfolio-terminal-title">Portfolio terminal</h2>
          <button type="button" className="p-icon" aria-label="Close terminal" onClick={onClose}><X size={21}/></button>
        </header>
        <div className="p-terminal-output" ref={output} role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((line,i)=><div key={i} className="p-terminal-entry">{line.command && <p className="p-command-line">$ {line.command}</p>}{line.art && <pre className="p-ascii" aria-hidden="true">{line.art}</pre>}<pre>{line.result}</pre></div>)}
        </div>
        <div className="p-terminal-commands" aria-label="Suggested commands">
          {suggestions.map(value=><button key={value} type="button" onClick={()=>{run(value);input.current?.focus();}}>{value}</button>)}
        </div>
        <form className="p-terminal-input" onSubmit={e=>{e.preventDefault();run(command);}}>
          <span aria-hidden="true">hackmack:~$</span>
          <input ref={input} aria-label="Terminal command" value={command} maxLength={200} onChange={e=>{setCommand(e.target.value);setPosition(0);}} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="help"
            onKeyDown={e=>{
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Tab" && !e.shiftKey && matches.length === 1 && command !== matches[0]) {
                e.preventDefault();
                setCommand(matches[0]);
                setPosition(0);
                return;
              }
              if(e.key==="ArrowUp" || e.key==="ArrowDown"){
                e.preventDefault();
                if (!position) draft.current = command;
                const next=Math.min(history.length,Math.max(0,position+(e.key==="ArrowUp"?1:-1)));
                setPosition(next); setCommand(next ? history[history.length-next] : draft.current);
              }
            }}/>
          <button type="submit" className="p-icon" aria-label="Run command"><ArrowUpRight size={20}/></button>
        </form>
      </div>
    </dialog>
  );
}

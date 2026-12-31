import { CopyEmail } from "./CopyEmail";
import { SkillMap } from "./SkillMap";
import { Credentials, Recognition } from "./Recognition";
import { findStudy } from "./caseStudies";
import { CaseStudy } from "./CaseStudy";
import { EngineeringLab } from "./EngineeringLab";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigationType, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Mail,
  FileText,
  X,
} from "lucide-react";
import { usePortfolio } from "../Context/PortfolioDataContext";
import { experienceBio } from "../utils/experience";
import { useExperience } from "./usePortfolioDate";
import { HeroTerminal } from "./HeroTerminal";
import { HeroOrbit } from "./HeroOrbit";
import { Chapters } from "./Chapters";
import {
  Button,
  ResumeButton,
  SectionHeading,
  PageHeading,
  SocialLinks,
  SkillGroups,
  ExperienceList,
  ProjectCard,
} from "./shared";
import {
  plain,
  text,
  techs,
  safeURL,
  emailURL,
  localResume,
  dateValue,
} from "./utils";

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      queueMicrotask(() => {
        if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      });
    };
  }, []);
  const study = findStudy(project.title);
  const code = safeURL(project.githubUrl || project.ghLink),
    live = safeURL(project.demoUrl || project.demoLink);
  return (
    <dialog
      ref={ref}
      className={study ? "p-dialog p-case-dialog" : "p-dialog"}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="p-dialog-content">
        <button
          className="p-icon p-dialog-close"
          onClick={onClose}
          aria-label="Close project"
        >
          <X size={22} />
        </button>
        <p className="p-eyebrow">{text(project.category, "Engineering")}</p>
        <h2 id="project-title">{text(project.title, "Project details")}</h2>
        {study ? <><CaseStudy study={study} /><details className="p-background"><summary>Project overview</summary><p>{plain(project.description)}</p></details></> : <p>{plain(project.description)}</p>}
        <h3>Technologies</h3>
        <ul className="p-tags">
          {techs(project.technologies).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="p-actions">
          {code && (
            <Button
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              secondary
            >
              Source code <ArrowUpRight size={16} />
            </Button>
          )}
          {live && (
            <Button href={live} target="_blank" rel="noopener noreferrer">
              Live demo <ArrowUpRight size={16} />
            </Button>
          )}
          {!code && !live && (
            <span className="p-muted">
              Private or client work — public source and demo are not available.
            </span>
          )}
        </div>
      </div>
    </dialog>
  );
}
function ProjectsGrid({ projects, headingLevel = 3 }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <div className="p-project-grid">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id || `${p.title}-${i}`}
            project={p}
            onSelect={setSelected}
            headingLevel={headingLevel}
          />
        ))}
      </div>
      {selected && (
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
export function Home() {
  const [skillProject, setSkillProject] = useState(null);
  const { about, projects } = usePortfolio();
  const displayYears = useExperience();
  const [firstName, ...surname] = text(about.name, "Aamir Saleem Lone").trim().split(/\s+/);
  const name = [firstName, ...surname].join(" ");
  const featured = useMemo(
    () =>
      [...projects]
        .sort(
          (a, b) =>
            Number(/enterprise loyalty/i.test(b.title)) -
            Number(/enterprise loyalty/i.test(a.title)),
        )
        .slice(0, 3),
    [projects],
  );
  return (
    <>
      <section id="home" className="p-container p-hero">
        <figure className="p-hero-scene">
          <div className="p-lens">
            <div className="p-dial" aria-hidden="true">
              <svg viewBox="0 0 400 400" fill="none" focusable="false">
                <circle cx="200" cy="200" r="191" stroke="#77dbeea6" strokeWidth="9"
                  pathLength="360" strokeDasharray=".38 2.62" />
                <g transform="rotate(-66 200 200)" strokeWidth="2">
                  <circle cx="200" cy="200" r="184" stroke="#6bdeef"
                    pathLength="360" strokeDasharray="34 244 20 62" />
                  <circle cx="200" cy="200" r="184" stroke="#b2a4ff"
                    pathLength="360" strokeDasharray="0 116 76 168" />
                </g>
              </svg>
              <span className="p-dial-beacon" />
            </div>
            <div className="p-portrait-turn">
              <img src="/cyber/aamir-right.webp" width="1254" height="1254"
                alt={`Portrait of ${name} wearing headphones and a black hoodie`} fetchPriority="high" />
            </div>
          </div>
          <HeroOrbit />
        </figure>
        <div className="p-hero-copy">
          <p className="p-eyebrow p-role">
            <span className="p-dot" /> Software Engineer · Bengaluru, India
          </p>
          <h1>{firstName} <span className="p-surname">{surname.join(" ")}</span><span className="p-accent">.</span></h1>
          <p className="p-hero-role">Backend &amp; Full-Stack Engineer</p>
          <p className="p-hero-description">
            I build reliable, scalable software — from enterprise APIs and
            event-driven systems to thoughtful React experiences.
          </p>
          <p className="p-hero-current">
            Currently at <strong>Comviva</strong>, building enterprise loyalty
            and rewards platforms.
          </p>
          <p className="p-hero-stack">
            Node.js · TypeScript · React · PostgreSQL · Kafka
          </p>
          <div className="p-actions">
            <Button to="/projects">
              Explore my work <ArrowRight size={18} />
            </Button>
            <ResumeButton secondary />
          </div>
          <SocialLinks recruiter />
        </div>
        <div className="p-hero-terminal-wrap"><HeroTerminal/></div>
      </section>
      <div className="p-container">
        <div className="p-proof">
          <div>
            <strong>{displayYears}</strong>
            <span>Years of experience</span>
          </div>
          <div>
            <strong>1M+</strong>
            <span>Users served by platform</span>
          </div>
          <div>
            <strong>~90</strong>
            <span>APIs covered by RBAC</span>
          </div>
          <div>
            <strong>15–20</strong>
            <span>Platform microservices</span>
          </div>
        </div>
      </div>
      <Chapters />
      <section id="work" className="p-container p-section">
        <div className="p-section-top">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected work"
            description="A selection of production systems and projects I have contributed to."
          />
          <Link className="p-text-link" to="/projects">
            All projects <ArrowRight size={17} />
          </Link>
        </div>
        {featured.length ? (
          <ProjectsGrid projects={featured} />
        ) : (
          <p>
            Project details are being updated.{" "}
            <Link to="/contact">Get in touch.</Link>
          </p>
        )}
      </section>
      <EngineeringLab />
      <section id="journey" className="p-container p-section p-journey">
        <figure className="p-sci-frame">
          <img
            src="/cyber/journey-960.webp"
            srcSet="/cyber/journey-600.webp 600w, /cyber/journey-960.webp 960w"
            sizes="(max-width: 700px) 95vw, (max-width: 1288px) 35vw, 420px"
            width="960"
            height="640"
            alt="Aamir wearing headphones and a black hoodie, working at his desk overlooking the city at night"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div>
          <SectionHeading eyebrow="My journey" title="Behind the systems." />
          <p>{experienceBio(plain(about.description), displayYears)}</p>
          <Link to="/about" className="p-text-link">Read my story <ArrowRight size={17}/></Link>
        </div>
      </section>
      <section id="experience" className="p-container p-section">
        <SectionHeading
          title="Engineering experience"
          description="I started as an intern in September 2022 and moved into full-time engineering in January 2023."
        />
        <Recognition compact />
        <ExperienceList />
      </section>
      <section id="stack" className="p-container p-section">
        <SectionHeading
          title="Technical toolkit"
          description="Choose a technology to see where I used it, then open a project to explore the details."
        />
        <SkillMap onSelect={setSkillProject} />
        {skillProject && <ProjectDialog project={skillProject} onClose={() => setSkillProject(null)} />}
        <SkillGroups />
      </section>
      <section id="about" className="p-container p-section">
        <div className="p-callout">
          <div>
            <h2>Let’s build something that works.</h2>
            <p>
              Interested in engineering opportunities, technical collaboration
              or a conversation about systems design?
            </p>
          </div>
          <Button to="/contact">
            Get in touch <ArrowRight size={17} />
          </Button>
        </div>
      </section>
    </>
  );
}
export function About() {
  const { about } = usePortfolio();
  const displayYears = useExperience();
  return (
    <div className="p-container p-page">
      <PageHeading
        eyebrow="About"
        title="Engineering with purpose."
        description="A practical approach to building software that remains reliable at scale."
      />
      <div className="p-about-grid">
        <img
          src="/cyber/aamir-white-shirt-640.webp"
          alt={`Portrait of ${text(about.name, "Aamir Saleem Lone")} in a white shirt`}
          width="640"
          height="640"
          loading="lazy"
        />
        <div>
          <h2>My background</h2>
          <p>
            {experienceBio(plain(about.description), displayYears)}
          </p>
          <SocialLinks />
          <ResumeButton secondary />
        </div>
      </div>
      <section className="p-section">
        <SectionHeading title="Career history" />
        <Recognition />
        <ExperienceList />
      </section>
      <section className="p-section">
        <SectionHeading title="Technical toolkit" />
        <SkillGroups />
      </section>
      <Credentials spoken />
    </div>
  );
}
export function Projects() {
  const { projects } = usePortfolio();
  const [params, setParams] = useSearchParams();
  // The static HTML always contains the full list, even for shared search URLs.
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const navigation = useNavigationType();
  useEffect(() => {
    // Keep typing synchronous while the router replaces the URL in a transition.
    if (!ready || navigation !== "REPLACE") setSearch(params.get("q") ?? "");
    setReady(true);
  }, [navigation, params, ready]);
  const categories = [
    ...new Set(projects.map((p) => text(p.category)).filter(Boolean)),
  ].sort();
  const canSortByDate = projects.length > 1 && projects.every(p => dateValue(p.date) > 0);
  const chosen = ready ? params.get("category") : null;
  const category = categories.includes(chosen) ? chosen : "all";
  const order = ready ? params.get("sort") : null;
  const sort = order === "title" || (canSortByDate && order === "date") ? order : "featured";

  function updateFilters(changes) {
    const next = new URLSearchParams(params);
    if ("q" in changes) setSearch(changes.q);
    else if (search) next.set("q", search);
    else next.delete("q");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    // Searching should not add a browser history entry for every keystroke.
    setParams(next, { replace: Object.keys(changes).length === 1 && "q" in changes });
  }

  const filtered = useMemo(() => {
    let list = projects.filter(
      (p) =>
        (category === "all" || text(p.category) === category) &&
        [p.title, p.description, ...techs(p.technologies)].some((v) =>
          text(v).toLowerCase().includes(search.trim().toLowerCase()),
        ),
    );
    if (sort === "title")
      list = [...list].sort((a, b) =>
        text(a.title).localeCompare(text(b.title)),
      );
    if (sort === "date")
      list = [...list].sort((a, b) => dateValue(b.date) - dateValue(a.date));
    return list;
  }, [projects, category, search, sort]);
  return (
    <div className="p-container p-page">
      <PageHeading
        eyebrow="Selected work"
        title="Projects & systems"
        description="Production work spanning backend platforms, web applications, mobile and real-time systems."
      />
      <div className="p-filters">
        <label>
          Search projects
          <input
            type="search"
            disabled={!ready}
            value={search}
            onChange={(e) => updateFilters({q: e.target.value})}
            placeholder="Search by name or technology"
          />
        </label>
        <label>
          Category
          <select
            disabled={!ready}
            value={category}
            onChange={(e) => updateFilters({category: e.target.value === "all" ? "" : e.target.value})}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select disabled={!ready} value={sort} onChange={(e) => updateFilters({sort: e.target.value === "featured" ? "" : e.target.value})}>
            <option value="featured">Default</option>
            <option value="title">Name A–Z</option>
            {canSortByDate && <option value="date">Newest first</option>}
          </select>
        </label>
      </div>
      <p className="p-meta" role="status">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>
      {filtered.length ? (
        <ProjectsGrid projects={filtered} headingLevel={2} />
      ) : (
        <div className="p-card p-empty">
          <h2>No matching projects</h2>
          <p>Try a different search or category.</p>
          <Button
            secondary
            onClick={() => updateFilters({q: "", category: "", sort: ""})}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
export function Resume() {
  const { about, contact } = usePortfolio();
  const remote = safeURL(contact.resumeURL);
  return (
    <div className="p-container p-page">
      <PageHeading
        eyebrow="Résumé"
        title="Experience & qualifications"
        description="A concise overview of my professional background. Download the PDF for the complete CV."
      />
      <div className="p-actions">
        <ResumeButton />
        <Button
          href={localResume}
          target="_blank"
          rel="noopener noreferrer"
          secondary
        >
          <FileText size={17} /> Open PDF
        </Button>
        <Link className="p-text-link" to="/recruiter">Recruiter overview <ArrowUpRight size={16} /></Link>
        {remote && (
          <a
            className="p-text-link"
            href={remote}
            target="_blank" rel="noopener noreferrer"
          >
            External document
          </a>
        )}
      </div>
      <section className="p-section">
        <SectionHeading title="Work experience" />
        <Recognition />
        <ExperienceList />
      </section>
      <section className="p-section">
        <SectionHeading title="Skills" />
        <SkillGroups />
      </section>
      <section className="p-section">
        <SectionHeading title="Academic qualifications" />
        <div className="p-education-grid">
          {about.education.map((e, i) => (
            <article className="p-card" key={i}>
              <GraduationCap size={24} />
              <h3>{text(e.degree)}</h3>
              <p>{text(e.institution)}</p>
              <p className="p-meta">
                {text(e.year)} · {text(e.score)}
              </p>
            </article>
          ))}
        </div>
      </section>
      <Credentials />
      <Credentials spoken />
    </div>
  );
}
export function Education() {
  const { about } = usePortfolio();
  return (
    <div className="p-container p-page">
      <PageHeading
        eyebrow="Education"
        title="Learning & qualifications"
        description="Academic background and continuous technical development."
      />
      <div className="p-education-grid">
        {about.education.map((e, i) => (
          <article key={i} className="p-card p-degree">
            <GraduationCap size={30} />
            <p className="p-meta">{text(e.year)}</p>
            <h2>{text(e.degree)}</h2>
            <p>{text(e.institution)}</p>
            <p className="p-company">{text(e.score)}</p>
            {e.note && <p>{text(e.note)}</p>}
          </article>
        ))}
      </div>
      <Credentials />
      <section className="p-section">
        <SectionHeading
          title="Technical development"
          description="Practical areas of ongoing learning and professional application."
        />
        <SkillGroups />
      </section>
      <div className="p-callout">
        <div>
          <h2>From academics to production</h2>
          <p>Explore my work experience and projects.</p>
        </div>
        <Button to="/resume">
          View résumé <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
export function Contact() {
  const { contact } = usePortfolio();
  const [state, setState] = useState("initializing"),
    [error, setError] = useState("");
  // The static page must never submit the visitor's draft before React takes over.
  const ready = state !== "initializing";
  useEffect(() => setState("idle"), []);
  const busy = useRef(false);
  const form = useRef(null);
  const fields = [
    ["user_name", "Name", "text", "name", 100],
    ["user_email", "Email", "email", "email", 254],
    ["subject", "Subject", "text", "off", 150],
    ["message", "Message", "textarea", "off", 4000],
  ];
  const submit = async (e) => {
    e.preventDefault();
    if (!ready || busy.current) return;
    setError("");
    const values = new FormData(e.currentTarget);
    if (
      [...values].some(
        ([key, val]) =>
          !String(val).trim() ||
          (key === "message" && String(val).trim().length < 10),
      )
    ) {
      setError(
        "Complete each field and enter at least 10 characters in the message.",
      );
      return;
    }
    busy.current = true;
    setState("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(
        "service_scq3s4o",
        "template_hckvbsb",
        form.current,
        {
          publicKey: "iswW2jJ51suRac3kO",
          limitRate: { id: "portfolio-contact", throttle: 10000 },
        },
      );
      form.current?.reset();
      setState("success");
    } catch {
      setError(
        "Message could not be sent. Please try again or email me directly.",
      );
      setState("idle");
    } finally {
      busy.current = false;
    }
  };
  return (
    <div className="p-container p-page">
      <PageHeading
        eyebrow="Contact"
        title="Let’s talk."
        description="Reach out about engineering opportunities, collaboration or technical questions."
      />
      <div className="p-contact-grid">
        <section className="p-card">
          <h2>Get in touch</h2>
          <p>
            <Mail size={18} />{" "}
            <a href={emailURL(contact.email)}>{text(contact.email)}</a>
          </p>
          {ready && <CopyEmail email={text(contact.email)} />}
          <p>
            <MapPin size={18} /> {text(contact.address)}
          </p>
          <SocialLinks extended />
        </section>
        <section className="p-card">
          <h2>Send a message</h2>
          <form method="post" ref={form} onSubmit={submit} className="p-form">
            {fields.map(([name, label, type, auto, max]) => (
              <label key={name} htmlFor={name}>
                {label}
                {type === "textarea" ? (
                  <textarea
                    id={name}
                    name={name}
                    disabled={!ready}
                    required
                    rows={5}
                    minLength={10}
                    maxLength={max}
                  />
                ) : (
                  <input
                    id={name}
                    name={name}
                    disabled={!ready}
                    type={type}
                    autoComplete={auto}
                    required
                    maxLength={max}
                  />
                )}
              </label>
            ))}
            {error && (
              <p role="alert" className="p-error">
                {error}
              </p>
            )}
            <p role="status">
              {state === "success"
                ? "Message sent. Thank you for reaching out."
                : state === "sending"
                  ? "Sending your message…"
                  : ""}
            </p>
            {ready ? (
              <Button type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send message"}{" "}
                <ArrowRight size={17} />
              </Button>
            ) : (
              <Button href={emailURL(contact.email)}>
                Email me directly <Mail size={17} />
              </Button>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
export function NotFound() {
  return (
    <div className="p-container p-page">
      <PageHeading
        title="Page not found"
        description="This page may have moved or no longer exists."
      />
      <Button to="/">
        Back to home <ArrowRight size={17} />
      </Button>
    </div>
  );
}

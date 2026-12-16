import { useState } from "react";
import { ArrowUpRight, CalendarDays, Check, CircleCheck, Clock3, Github, PencilLine, RotateCcw, Activity, ArrowRight, ChevronDown } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "../data";
import type { ProjectData } from "../types";
import { SubtitlePipeline } from "./SubtitlePipeline";

const examples = [
  { id: "penciltap", name: "PencilTap" },
  { id: "blushtime", name: "BlushTime" },
  { id: "home_ops", name: "Home Ops" },
  { id: "subtitle_translator", name: "Subtitles" },
] as const;

function RewriteSample() {
  const [applied, setApplied] = useState(false);
  const [short, setShort] = useState(false);
  const draft = "hey can we move our call to 3 im running a little late";
  const result = short ? "Running late. Can we talk at 3?" : "Could we move our call to 3? I’m running a little late.";
  return <>
    <div className="sample-label"><PencilLine size={15} /> PencilTap <span>Sample draft</span></div>
    <div className="draft"><span className="sample-kicker">{applied ? "Updated draft" : "Selected text"}</span>
      <p>{applied ? result : <mark>{draft}</mark>}</p>
    </div>
    <div className="rewrite">
      <div className="flex gap-2 items-center">
        <span className="sample-kicker mr-auto">{applied ? "Original" : "Preview"}</span>
        {!applied && ["Friendly", "Short"].map((label, i) =>
          <button type="button" key={label} aria-pressed={short === Boolean(i)} onClick={() => setShort(Boolean(i))}>{label}</button>)}
      </div>
      <p aria-live="polite">{applied ? draft : result}</p>
    </div>
    <div className="sample-actions">
      <a href={PROJECTS.penciltap.storeUrl} target="_blank" rel="noreferrer">Chrome Web Store <ArrowUpRight size={14}/></a>
      <button type="button" onClick={() => setApplied(!applied)}>{applied ? <RotateCcw size={15}/> : <Check size={15}/>}{applied ? "Undo" : "Use rewrite"}</button>
    </div>
  </>;
}

function BookingSample() {
  const [phase, setPhase] = useState(0);
  return <>
    <div className="sample-label"><CalendarDays size={16}/> BlushTime <span>Simulated booking</span></div>
    <div className="draft">
      <span className="sample-kicker">Appointment · 2:00 pm</span>
      <p aria-live="polite">{["Available to book", "Held during checkout", "Confirmed once", "Still one booking"][phase]}</p>
    </div>
    <div className="rewrite">
      <span className="sample-kicker">What happens behind the scenes</span>
      <p>{["Two people want the same time. Try holding the appointment for one of them.", "A database hold keeps the second person from reserving the same time.", "The payment event was verified and recorded. What if the same event arrives again?", "The event was already processed. The duplicate leaves both the payment and the booking unchanged."][phase]}</p>
    </div>
    <div className="sample-actions"><span>Bookings · {phase >= 2 ? 1 : 0}</span>
      <button type="button" onClick={() => setPhase((phase + 1) % 4)}>{["Hold slot", "Confirm payment", "Replay event", "Start again"][phase]} <ArrowRight size={15}/></button>
    </div>
  </>;
}

function HealthSample() {
  const [stale, setStale] = useState(false);
  return <>
    <div className="sample-label"><Activity size={16}/> Home Ops <span>Simulated readings</span></div>
    <div className="grid gap-2 my-4" aria-live="polite">
      {[["Container", "Running"], ["Web service", "Health check failed"], ["Backup", "Verified"]].map(([label,value],i) =>
        <div className="reading" key={label}>{label}
          <span>{stale ? <Clock3 size={14}/> : i === 1 ? <Activity size={14}/> : <CircleCheck size={14}/>}{stale ? "No current data" : value}</span>
        </div>)}
    </div>
    <p className="text-sm">{stale ? "Old readings are cleared when the feed stops." : "The process is running, but the web service failed its check."}</p>
    <div className="sample-actions"><span>Feed · {stale ? "Paused" : "Active"}</span>
      <button type="button" onClick={() => setStale(!stale)}>{stale ? "Resume feed" : "Pause feed"}</button>
    </div>
  </>;
}

export function ProjectShowcase() {
  const [selected, select] = useState<string>("penciltap");
  return <section aria-label="Interactive project examples" className="showcase min-w-0">
    <div className="example-picker" role="group" aria-label="Project demo">
      {examples.map(({id,name}) => <button type="button" key={id} aria-pressed={selected === id} onClick={() => select(id)}>{name}</button>)}
    </div>
    {selected === "subtitle_translator" ? <SubtitlePipeline/> :
      <div className="sample-panel">
        {selected === "penciltap" ? <RewriteSample/> : selected === "blushtime" ? <BookingSample/> : <HealthSample/>}
      </div>}
  </section>;
}

const projects: ProjectData[] = Object.values(PROJECTS);
const filters = ["Featured", ...SKILL_CATEGORIES.map(c => c.title), "All"];

export function ProjectGallery() {
  const [filter, setFilter] = useState("Featured");
  const visible = projects.filter(p => filter === "All" || (filter === "Featured" ? p.featured : p.areas.includes(filter)));
  return <section id="projects" aria-labelledby="projects-title" className="scroll-mt-32">
    <div className="flex flex-wrap gap-4 items-center justify-between mb-5">
      <h2 className="text-2xl font-semibold tracking-tight" id="projects-title">Projects <span className="count" aria-live="polite">{visible.length} / {projects.length}</span></h2>
      <div className="filters" role="group" aria-label="Filter projects">{filters.map(area =>
        <button key={area} type="button" aria-pressed={filter===area} onClick={() => setFilter(area)}>{area}</button>)}</div>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
      {visible.map(p => <article key={p.title} className="project">
        <div className="project-note">{p.subtitle}</div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <ul aria-label="Technologies">{p.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <details>
          <summary>Implementation <ChevronDown size={15}/></summary>
          <p>{p.details}</p>
        </details>
        {(p.githubUrl || p.storeUrl) && <div className="project-links">
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={p.title+" on GitHub"}><Github size={15}/> GitHub</a>}
          {p.storeUrl && <a href={p.storeUrl} target="_blank" rel="noreferrer">Chrome Web Store <ArrowUpRight size={14}/></a>}
        </div>}
      </article>)}
    </div>
  </section>;
}

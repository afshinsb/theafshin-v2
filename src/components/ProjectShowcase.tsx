import { useState } from "react";
import { ArrowUpRight, Github, ChevronDown } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "../data";
import type { ProjectData } from "../types";
import { ProjectScreens } from "./ProjectScreens";
import { PencilTapDemo } from "./PencilTapDemo";
import { BlushTimeDemo } from "./BlushTimeDemo";
import "./showcase.css";
import { SubtitlePipeline } from "./SubtitlePipeline";

const examples = [
  { id: "home_ops", name: "Home Ops" },
  { id: "penciltap", name: "PencilTap" },
  { id: "blushtime", name: "BlushTime" },
  { id: "subtitle_translator", name: "Subtitles" },
] as const;

export function ProjectShowcase() {
  const [selected, select] = useState<string>(examples[0].id);
  return <section aria-label="Interactive project examples" className="showcase min-w-0">
    <div className="example-picker" role="group" aria-label="Project demo">
      {examples.map(({id,name}) => <button type="button" key={id} aria-pressed={selected === id} onClick={() => select(id)}>{name}</button>)}
    </div>
    <div className="demo-stage">
      {selected === "home_ops" && <ProjectScreens preview/>}
      {selected === "penciltap" && <PencilTapDemo/>}
      {selected === "blushtime" && <BlushTimeDemo/>}
      {selected === "subtitle_translator" && <SubtitlePipeline/>}
    </div>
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
          {p === PROJECTS.home_ops && <ProjectScreens/>}
          {p === PROJECTS.penciltap && <ProjectScreens pencil/>}
          {p.storeUrl && <a href={p.storeUrl} target="_blank" rel="noreferrer">Chrome Web Store <ArrowUpRight size={14}/></a>}
        </div>}
      </article>)}
    </div>
  </section>;
}

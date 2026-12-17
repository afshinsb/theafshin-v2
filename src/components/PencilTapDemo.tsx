import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Check, Heart, Minimize2, RotateCcw, Shuffle } from "lucide-react";
import { PROJECTS } from "../data";
import { ProjectScreens } from "./ProjectScreens";

const tones = [
  { name: "Friendly", icon: Heart },
  { name: "Professional", icon: BriefcaseBusiness },
  { name: "Shorten", icon: Minimize2 },
];
const drafts = [
  {
    original: "hey can we move our call to 3 im running a little late",
    versions: ["Could we move our call to 3? I’m running a little late.", "I’m running behind schedule. Would 3 p.m. work for our call?", "Running late. Can we talk at 3?"],
  },
  {
    original: "can u check the new design and tell me today if its ok",
    versions: ["Could you take a look at the new design today? I’d love your feedback.", "Please review the new design and confirm your approval today.", "Can you review the design today?"],
  },
  {
    original: "fixed that thing with the login can you try it again",
    versions: ["I fixed the login issue. Could you give it another try?", "The sign-in issue is resolved. Please try signing in again.", "Login fixed. Try again?"],
  },
];

export function PencilTapDemo() {
  const [sample, setSample] = useState(0);
  const [tone, setTone] = useState(0);
  const [applied, setApplied] = useState(false);
  const draft = drafts[sample];
  const rewrite = draft.versions[tone];

  return <div className="product-frame">
    <section className="pencil" aria-label="PencilTap sample editor">
      <div className="pencil-head">
        <img src="/penciltap/ptlogo.png" alt="" width="26" height="26"/> PencilTap
        <button type="button" onClick={() => { setApplied(false); setSample((sample + 1) % drafts.length); }}>
          <Shuffle size={14}/> Next draft
        </button>
      </div>
      <div className="pencil-draft">
        <span>{applied ? "Updated draft" : "Selected text"}</span>
        <p aria-live="polite">{applied ? rewrite : <mark>{draft.original}</mark>}</p>
        <img src="/penciltap/ptlogo.png" alt="" width="25" height="25"/>
      </div>
      <div className="pencil-pop">
        <div className="pencil-tones" role="group" aria-label="Writing mode">
          {tones.map(({name, icon: Icon}, i) => <button key={name} type="button" aria-pressed={tone === i}
            onClick={() => {setTone(i); setApplied(false);}}><Icon size={13}/>{name}</button>)}
        </div>
        <p key={tone + "-" + sample} aria-live="polite">{applied ? draft.original : rewrite}</p>
        <div className="pencil-foot">
          <span>{applied ? "Original text" : "Preview"}</span>
          <button type="button" onClick={() => setApplied(!applied)}>
            {applied ? <><RotateCcw size={14}/> Undo</> : <><Check size={15}/> Apply</>}
          </button>
        </div>
      </div>
    </section>
    <div className="product-links">
      <ProjectScreens pencil/>
      <a href={PROJECTS.penciltap.storeUrl} target="_blank" rel="noreferrer">Chrome Web Store <ArrowUpRight size={15}/></a>
    </div>
  </div>;
}

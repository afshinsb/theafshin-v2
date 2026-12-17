import { useRef, useState } from "react";
import { ArrowUpRight, Github, Images, X } from "lucide-react";
import { PROJECTS } from "../data";

const homeScreens = [
  { id: "overview", label: "Dashboard", alt: "Home Ops app launcher with grouped shortcuts, server usage and operations panels" },
  { id: "mobile", label: "Mobile", alt: "A phone layout with a compact dock of app icons and a network status panel" },
  { id: "appearance", label: "Themes", alt: "Appearance settings for the Dark, Light and Paper themes and accent colors" },
  { id: "hosts", label: "Hosts", alt: "Resource meters and network activity for three demo machines" },
];

const pencilScreens = [
  { id: "penpreview", label: "Preview", alt: "PencilTap preview beside the selected draft" },
  { id: "penmodes", label: "Modes", alt: "Quick actions menu for changing tone and length" },
  { id: "pentoolbar", label: "Toolbar", alt: "PencilTap toolbar with pinned writing modes and per-site preferences" },
];

export function ProjectScreens({ preview = false, pencil = false }: { preview?: boolean; pencil?: boolean }) {
  const screens = pencil ? pencilScreens : homeScreens;
  const title = pencil ? "PencilTap" : "Home Ops";
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const screen = screens[index];

  function show(index: number) {
    setIndex(index);
    dialog.current?.showModal();
  }

  return <>
    {preview ? <div className="product-frame">
      <div className="ops-captures">
        <button className="ops-image" type="button" aria-label="Enlarge Home Ops dashboard" aria-haspopup="dialog" onClick={() => show(0)}>
          <img src="/home-ops/overview.png" alt={homeScreens[0].alt} width="1400" height="880" />
        </button>
        {[1,3].map(i => <button key={i} type="button" aria-label={"Enlarge Home Ops " + homeScreens[i].label} aria-haspopup="dialog" onClick={() => show(i)}>
          <img loading="lazy" src={`/home-ops/${homeScreens[i].id}.png`} alt={homeScreens[i].alt}/>
        </button>)}
      </div>
      <div className="product-links">
        <button type="button" aria-haspopup="dialog" onClick={() => show(0)}>Explore dashboard <ArrowUpRight size={16}/></button>
        <a href={PROJECTS.home_ops.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
      </div>
    </div> : <button type="button" className="ops-link" aria-label={title + " screenshots"} aria-haspopup="dialog" onClick={() => show(0)}>
      <Images size={15}/> Screenshots
    </button>}
    <dialog ref={dialog} aria-label={title + " screenshots"} className="ops-tour"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const step = event.key === "ArrowRight" ? 1 : -1;
          setIndex(current => (current + step + screens.length) % screens.length);
        }
      }}>
      <div>
        <header>
          <h2>{title} <span>{pencil ? "Chrome extension" : "Demo data"}</span></h2>
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </header>
        <div className="ops-screen" aria-live="polite">
          <img loading="lazy" src={`/${pencil ? "penciltap" : "home-ops"}/${screen.id}.png`} alt={screen.alt} />
        </div>
        <div className="filters justify-center" role="group" aria-label={title + " views"}>
          {screens.map(({ id, label }, i) =>
            <button type="button" key={id} aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</button>)}
        </div>
      </div>
    </dialog>
  </>;
}

import { useRef, useState } from "react";
import { ArrowUpRight, Images, X } from "lucide-react";

// Original Home Ops demo captures only. No live dashboard or external requests.
const screens = [
  { id: "overview", label: "Dashboard", alt: "Home Ops app launcher with grouped shortcuts, server usage and operations panels" },
  { id: "mobile", label: "Mobile", alt: "A phone layout with a compact dock of app icons and a network status panel" },
  { id: "appearance", label: "Themes", alt: "Appearance settings for the Dark, Light and Paper themes and accent colors" },
  { id: "hosts", label: "Hosts", alt: "Resource meters and network activity for three demo machines" },
];

export function HomeOpsTour({ preview = false }: { preview?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const screen = screens[index];

  function openTour() {
    setIndex(0);
    dialog.current?.showModal();
  }

  return <>
    <button type="button" className={preview ? "ops-preview" : "ops-link"}
      aria-haspopup="dialog" onClick={openTour}>
      {preview ? <>
        <img src="/home-ops/overview.png" alt={screens[0].alt} width="1400" height="880" />
        <span><span>Home Ops · 4 screens</span><strong>Explore dashboard <ArrowUpRight size={16}/></strong></span>
      </> : <><Images size={15}/> Screenshots</>}
    </button>
    <dialog ref={dialog} aria-label="Home Ops screenshots" className="ops-tour"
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
          <h2>Home Ops <span>Demo data</span></h2>
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X size={20}/></button>
        </header>
        <div className="ops-screen" aria-live="polite">
          <img src={`/home-ops/${screen.id}.png`} alt={screen.alt} />
        </div>
        <div className="filters justify-center" role="group" aria-label="Dashboard views">
          {screens.map(({ id, label }, i) =>
            <button type="button" key={id} aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</button>)}
        </div>
      </div>
    </dialog>
  </>;
}

/**
 * Suspended Shrine visual system: editorial captions orbit a continuous scroll-led light installation.
 * Preserve off-axis composition, ceremonial restraint, and the ascent from warm earth to deep indigo.
 */
import { ArrowDown, ArrowUpRight, MoveDown } from "lucide-react";
import { useEffect, useState } from "react";
import RealmScene from "@/components/RealmScene";

const earthArt = "/manus-storage/orun-earth_9f0bb20e.jpg";
const veilArt = "/manus-storage/orun-veil_f4f9bbfa.jpg";
const cosmosArt = "/manus-storage/orun-cosmos_3fa81bca.jpg";
const glyph = "/manus-storage/orun-solar-glyph_6968036c.png";

type Caption = {
  eyebrow: string;
  title: string;
  body: string;
  range: [number, number];
  alignment: "left" | "right";
};

const captions: Caption[] = [
  {
    eyebrow: "01 / ILÉ-AYÉ",
    title: "The earth remembers\nthe shape of light.",
    body: "A low field of laterite, breath, and rising dust. Remain close to what carries you.",
    range: [0.08, 0.31],
    alignment: "left",
  },
  {
    eyebrow: "02 / THE VEIL",
    title: "Ascend slowly.\nThe veil is listening.",
    body: "Where ground thins into air, warmth loosens its hold and the horizon begins to open.",
    range: [0.34, 0.59],
    alignment: "right",
  },
  {
    eyebrow: "03 / ÌMỌ́LẸ̀ I",
    title: "The restless\ncurrent.",
    body: "A sharp blue presence moves before thought can name it.",
    range: [0.61, 0.75],
    alignment: "left",
  },
  {
    eyebrow: "04 / ÌMỌ́LẸ̀ II",
    title: "What flows\nfinds a way.",
    body: "A slow coral ribbon gathers the scattered parts of the journey.",
    range: [0.75, 0.89],
    alignment: "right",
  },
  {
    eyebrow: "05 / ÌRÀWỌ̀",
    title: "The light\nthat does not move.",
    body: "At the far edge, a gold stillness makes room for everything beneath it.",
    range: [0.89, 1.01],
    alignment: "left",
  },
];

function getCaption(progress: number) {
  return captions.find((caption) => progress >= caption.range[0] && progress <= caption.range[1]);
}

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const activeCaption = getCaption(progress);

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const moveTo = (destination: number) => {
    const availableHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: destination * availableHeight, behavior: "smooth" });
  };

  const earthOpacity = Math.max(0, 0.42 - progress * 1.3);
  const veilOpacity = Math.max(0, Math.min(0.36, 0.72 - Math.abs(progress - 0.44) * 2.6));
  const cosmosOpacity = Math.max(0, Math.min(0.3, (progress - 0.47) * 0.75));

  return (
    <main className="experience" aria-label="Òrun and Ilé-Ayé, a scroll-driven light installation">
      <div className="scene-stack" aria-hidden="true">
        <div className="scene-art scene-art-earth" style={{ opacity: earthOpacity, backgroundImage: `url(${earthArt})` }} />
        <div className="scene-art scene-art-veil" style={{ opacity: veilOpacity, backgroundImage: `url(${veilArt})` }} />
        <div className="scene-art scene-art-cosmos" style={{ opacity: cosmosOpacity, backgroundImage: `url(${cosmosArt})` }} />
        <RealmScene progress={progress} />
        <div className="scene-grain" />
        <div className="entry-atmosphere" style={{ opacity: Math.max(0, 1 - progress * 2.15) }}>
          <span className="entry-earth-glow" />
          <span className="entry-veil-ring" />
          <span className="entry-thread entry-thread-one" />
          <span className="entry-thread entry-thread-two" />
          <span className="entry-spark entry-spark-one" />
          <span className="entry-spark entry-spark-two" />
        </div>
      </div>

      <header className="masthead">
        <button className="brand" onClick={() => moveTo(0)} aria-label="Return to the beginning of the journey">
          <img src={glyph} alt="" />
          <span><i>Òrun</i><b>/</b><i>Ilé-Ayé</i></span>
        </button>
        <p className="masthead-note">A passage in light</p>
        <button className="soundless-control" onClick={() => setEntered((value) => !value)} aria-pressed={entered}>
          <span className="control-dot" />
          {entered ? "Journey active" : "Enter the passage"}
        </button>
      </header>

      <div className="story-track" aria-hidden="true" />

      <section className={`intro-panel ${progress < 0.1 ? "is-active" : ""}`} aria-hidden={progress >= 0.1}>
        <p className="eyebrow">A scroll-led light installation</p>
        <h1><i>Òrun</i><span>/</span><i>Ilé-Ayé</i></h1>
        <p className="intro-copy">A contemporary meditation on the passage between earth and the unseen.</p>
        <div className="intro-compass"><img src={glyph} alt="" /><span>THE THRESHOLD HOLDS</span></div>
        <button className="begin-button" onClick={() => moveTo(0.13)}>
          <span>Begin below</span><ArrowDown size={16} strokeWidth={1.4} />
        </button>
      </section>

      <section className={`caption-panel ${activeCaption ? "is-active" : ""} ${activeCaption?.alignment === "right" ? "is-right" : ""}`} aria-live="polite">
        {activeCaption && (
          <div className="caption-content" key={activeCaption.eyebrow}>
            <p className="eyebrow">{activeCaption.eyebrow}</p>
            <h2>{activeCaption.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <p className="caption-copy">{activeCaption.body}</p>
            <img className="caption-compass" src={glyph} alt="" />
            <span className="caption-thread" />
          </div>
        )}
      </section>

      <aside className="journey-index" aria-label="Journey index">
        <p>SCROLL TO PASS</p>
        <div className="index-line"><span style={{ transform: `scaleY(${Math.max(0.04, progress)})` }} /></div>
        <div className="index-numbers"><b>{String(Math.round(progress * 100)).padStart(2, "0")}</b><span>100</span></div>
      </aside>

      <nav className="realm-nav" aria-label="Jump through the journey">
        {[
          ["Earth", 0.12],
          ["Veil", 0.43],
          ["Òrun", 0.78],
        ].map(([label, destination]) => (
          <button key={label as string} className={Math.abs(progress - Number(destination)) < 0.13 ? "is-current" : ""} onClick={() => moveTo(Number(destination))}>
            <span />{label as string}
          </button>
        ))}
      </nav>

      <div className="edge-note left-note"><MoveDown size={13} strokeWidth={1.3} /><span>SCROLL TO ASCEND</span></div>
      <button className="edge-note right-note" onClick={() => moveTo(Math.min(1, progress + 0.14))} aria-label="Continue through the journey">
        <span>CONTINUE</span><ArrowUpRight size={13} strokeWidth={1.3} />
      </button>
      <p className="cultural-note">A contemporary visual interpretation inspired by Yoruba cosmological ideas.</p>
    </main>
  );
}

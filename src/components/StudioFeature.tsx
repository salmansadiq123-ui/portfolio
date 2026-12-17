import Image from "next/image";
import Reveal from "./Reveal";

export const STUDIO_URL = "https://studio.salmansadiq.com";

const steps = [
  { n: "01", t: "Pick a template", d: "Fill in your brand, headline and offer — the template updates live, and Magic generate tries new layouts." },
  { n: "02", t: "Edit anything", d: "Text, shapes, images, backgrounds and layers. Resize for any platform and add extra pages." },
  { n: "03", t: "Export", d: "Download PNG, 2× PNG, JPG, every page at once — or a 1080p video." },
];

export default function StudioFeature() {
  return (
    <section className="section wrap labf" id="studio">
      <div className="labf__grid">
        <div>
          <span className="eyebrow">New · Salman Studio</span>
          <h2 className="section__title">
            Design it in your <span className="serif">browser.</span>
          </h2>
          <p className="section__aside" style={{ marginTop: 24 }}>
            A design editor I built for quick social posts, flyers and ads: start from a template, make it yours, and export
            images or video — no install needed.
          </p>
          <ol className="labf__steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="mono">{s.n}</span>
                <div>
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="labf__cta">
            <a href={STUDIO_URL} className="btn" data-cursor="Open" target="_blank" rel="noreferrer">
              Open Salman Studio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <span className="labf__note mono">Free account · studio.salmansadiq.com</span>
          </div>
        </div>
        <Reveal y={60}>
          <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="studiof" data-cursor="Open" aria-label="Open Salman Studio">
            <div className="web__bar" aria-hidden>
              <i />
              <i />
              <i />
              <span>studio.salmansadiq.com</span>
            </div>
            <Image src="/web/studio-d.webp" alt="Salman Studio editor with a template, tools panel and page canvas" width={1200} height={750} sizes="(max-width: 960px) 92vw, 48vw" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

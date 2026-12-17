"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Reveal from "./Reveal";
import { appProjects } from "@/data/projects";
import { skills } from "@/data/profile";
import { webApps } from "@/data/webapps";
import { useState } from "react";

const WEB_START = 6;

const ease = [0.22, 1, 0.36, 1] as const;

// How each app was taken from idea to store: shown once above the case studies.
const process = [
  { n: "01", t: "Discover", d: "Who plays it, where and for how long — goals, pain points, competitors." },
  { n: "02", t: "Flows", d: "User journeys from first launch to the win moment, with no dead ends." },
  { n: "03", t: "Wireframe", d: "Layouts on a phone grid, thumb zones first, then hierarchy." },
  { n: "04", t: "UI system", d: "Palette, type, icons, characters and motion that feel like one product." },
  { n: "05", t: "Test & ship", d: "Cross-device QA, tuning from real use, then store-ready screenshots." },
];

export default function AppDesign() {
  const [allWeb, setAllWeb] = useState(false);
  const web = allWeb ? webApps : webApps.slice(0, WEB_START);
  return (
    <section className="section wrap" id="uiux">
      <div className="section__head">
        <div>
          <span className="eyebrow">UI/UX &amp; app design</span>
          <h2 className="section__title">
            Apps &amp; web I <span className="serif">designed</span>
          </h2>
        </div>
        <p className="section__aside">
          Mobile apps and web products designed end to end — user flows, wireframes, UI and characters — then tested on
          real screens until they felt effortless.
        </p>
      </div>

      <ol className="uxproc" aria-label="My UI/UX process">
        {process.map((s, i) => (
          <motion.li
            key={s.n}
            className="uxproc__step"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease, delay: i * 0.06 }}
          >
            <span className="mono">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </motion.li>
        ))}
      </ol>

      <h3 className="uxsub">
        Mobile apps <span className="mono">{appProjects.length}</span>
      </h3>
      <div className="apps">
        {appProjects.map((p, i) => {
          // shots[0] is the store feature graphic; the rest are phone screens.
          const screens = p.shots.slice(1, 4);
          return (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <Link href={`/work/${p.slug}`} className="app" data-cursor="Open" style={{ ["--app" as string]: p.accent }}>
                <div className="app__stage">
                  {screens.map((s, j) => (
                    <motion.div
                      key={s.src}
                      className={`phone phone--${j}`}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.9, ease, delay: 0.1 + j * 0.1 }}
                    >
                      <Image src={s.src} alt={`${p.name} screen ${j + 1}`} width={s.w} height={s.h} sizes="(max-width: 760px) 30vw, 160px" />
                    </motion.div>
                  ))}
                </div>
                <div className="app__body">
                  <div className="app__top">
                    <Image className="app__icon" src={`/work/${p.slug}/icon.webp`} alt="" width={56} height={56} />
                    <div>
                      <h3 className="app__name">{p.name}</h3>
                      <p className="app__tag">{p.tagline}</p>
                    </div>
                    <span className="app__go" aria-hidden>
                      ↗
                    </span>
                  </div>
                  <div className="cell__tags">
                    {p.deliverables.map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <h3 className="uxsub">
        Web products · Kakushin <span className="mono">{webApps.length}</span>
      </h3>
      <div className="webs">
        {web.map((w, i) => (
          <motion.a
            key={w.slug}
            href={w.url}
            target="_blank"
            rel="noreferrer"
            className="web"
            data-cursor="Visit"
            style={{ ["--app" as string]: w.accent }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
          >
            <div className="web__stage">
              <div className="web__browser">
                <div className="web__bar" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span>{w.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                </div>
                <Image src={`/web/${w.slug}-d.webp`} alt={`${w.name} website, desktop`} width={1200} height={750} sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw" />
              </div>
              <div className="web__phone">
                <Image src={`/web/${w.slug}-m.webp`} alt={`${w.name} website, mobile`} width={360} height={779} sizes="90px" />
              </div>
            </div>
            <div className="web__body">
              <div>
                <h4 className="web__name">{w.name}</h4>
                <p className="web__kind">{w.kind}</p>
              </div>
              <span className="app__go" aria-hidden>
                ↗
              </span>
            </div>
          </motion.a>
        ))}
      </div>
      {webApps.length > WEB_START && (
        <div className="catalog__more">
          <button className="btn btn--ghost" onClick={() => setAllWeb((v) => !v)} aria-expanded={allWeb}>
            {allWeb ? "Show fewer" : <>Show all web products <span className="mono" style={{ fontSize: 12 }}>({webApps.length - WEB_START} more)</span></>}
          </button>
        </div>
      )}

      <Reveal className="uxskills">
        <h3>UI/UX toolkit</h3>
        <div className="cell__tags">
          {skills.uiux.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

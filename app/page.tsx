import Image from "next/image";
import Link from "next/link";
import Timecode from "@/components/motion/Timecode";
import { getWork, localPhoto } from "@/lib/work";
import { isSafeImage } from "@/lib/clara";
import { clients, disciplines, site } from "@/lib/site";

export const revalidate = 60;

const BARS = 56;
const heights = Array.from({ length: BARS }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.61) * 0.55 + Math.sin(i * 0.23 + 1) * 0.35 + Math.sin(i * 1.7) * 0.15);
  return Math.round(8 + v * 62);
});
const photos = [
  { src: "/img/photos/grk-studio.webp", cap: "GRK · Summer OnAir Branding" },
  { src: "/img/photos/festival-stage.webp", cap: "Festival photography" },
  { src: "/img/photos/genk-on-stage.webp", cap: "Genk On Stage 2026" },
];
const meters = [
  { v: "150+", l: "Jingles and sweepers produced", a: 0.78 },
  { v: "3000+", l: "Event and festival shots", a: 0.95 },
  { v: "2", l: "Countries: the Netherlands and Belgium", a: 0.35 },
  { v: "15+", l: "Years in audio and photography", a: 0.62 },
];
const values = ["Made to remember", "We fit your brand", "Bringing the energy", "Always on time"];

export default async function Home() {
  const work = (await getWork()).slice(0, 6);
  const tracks = disciplines.flatMap((d) => d.banners.map((b) => ({ ...b, d })));

  return (
    <>
      {/* 1. A waveform that grows into a photograph while you scroll */}
      <section className="wave-hero" data-progress="pin" data-steps={3} data-active="0" aria-labelledby="hero-h">
        <div className="wave-stick">
          <div className="wave" aria-hidden="true">
            {heights.map((h, i) => <i key={i} style={{ ["--h" as string]: h, ["--x" as string]: i, ["--dl" as string]: `${(i % 9) * -0.13}s` }} />)}
          </div>
          <span className="flash" aria-hidden="true" />
          <div className="wave-hud" aria-hidden="true">
            <span className="rec-dot">REC</span>
            <Timecode />
          </div>
          <div className="wrap wave-copy">
            <h1 id="hero-h">
              <span>Sound you remember.</span>
              <span>Images that stay.</span>
            </h1>
            <p className="wave-sub">Audio branding for radio and photography of festivals and live events, by Koodh Media Group.</p>
            <div className="wave-cta">
              <a className="btn btn-grad" href={`mailto:${site.email}`}>Let’s talk</a>
              <a className="btn btn-ghost" href="#work">See our work</a>
            </div>
          </div>
          <ul className="wave-caps" aria-hidden="true">
            {photos.map((p, i) => <li key={p.cap} data-i={i}>{p.cap}</li>)}
          </ul>
          <span className="cue" aria-hidden="true">Scroll to develop</span>
        </div>
      </section>

      {/* 2. Clients */}
      <section className="clients" aria-label="Clients">
        <div className="wrap clients-in">
          <p data-reveal="rise">Trusted by radio stations and events</p>
          <ul data-stagger="pop">
            {clients.map((c) => <li key={c.name}><img src={c.logo} alt={c.name} style={{ height: c.h * 0.85 }} loading="lazy" /></li>)}
          </ul>
        </div>
      </section>

      {/* 3. Sound | Images: a divider sweeps across the screen */}
      <section className="wipe" data-progress="pin" aria-label="What we do">
        <div className="wipe-stick">
          <div className="wipe-side wipe-sound">
            <div className="eq" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ ["--dl" as string]: `${(i % 6) * -0.17}s`, ["--m" as string]: 0.35 + ((i * 37) % 60) / 100 }} />)}</div>
            <div className="wrap wipe-copy">
              <h2>Sound.</h2>
              <p>Jingles, sweepers, station IDs and promos that make your station sound like itself.</p>
              <Link className="btn btn-light" href="/audio-branding">Audio branding</Link>
            </div>
          </div>
          <div className="wipe-side wipe-images">
            <Image src="/img/photos/stage-silhouette.webp" alt="" fill sizes="100vw" />
            <div className="wrap wipe-copy right">
              <h2>Images.</h2>
              <p>Festivals, concerts and live events, from the front of the stage and from the air.</p>
              <Link className="btn btn-light" href="/photography">Event photography</Link>
            </div>
          </div>
          <span className="wipe-line" aria-hidden="true"><i /></span>
        </div>
      </section>

      {/* 4. Work on a film strip */}
      <section className="film" id="work" data-progress="pin" style={{ ["--n" as string]: work.length }} aria-labelledby="work-h">
        <div className="film-stick">
          <div className="wrap film-head">
            <h2 id="work-h">Recent work</h2>
            <Link className="ul" href="/work">All work</Link>
          </div>
          <div className="film-rail">
            {work.map((w, i) => {
              const src = isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug];
              return (
                <Link className="frame" key={w.id} href={`/nieuws/${w.slug}`} style={{ ["--i" as string]: i }}>
                  <span className="frame-img">{src ? <Image src={src} alt="" fill sizes="(max-width: 760px) 80vw, 46vw" /> : null}</span>
                  <span className="frame-meta"><span>{String(i + 1).padStart(2, "0")}A</span><span>KMG</span></span>
                  <span className="frame-title">{w.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Services as a tracklist */}
      <section className="tracks" aria-labelledby="tracks-h">
        <div className="wrap">
          <div className="tracks-head">
            <h2 id="tracks-h" data-reveal="mask">The tracklist</h2>
            <p data-reveal="rise">Two things, done with the same passion: a signature sound for radio and striking images of live events.</p>
          </div>
          <ol className="tracklist" data-stagger="slide">
            {tracks.map((t, i) => (
              <li key={t.title}>
                <Link href={`/${t.d.slug}`}>
                  <span className="t-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="t-eq" aria-hidden="true"><i /><i /><i /><i /></span>
                  <span className="t-title">{t.title}<small>{t.what}</small></span>
                  <span className="t-kind">{t.d.name}</span>
                  <span className="t-len">{t.length}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Numbers on VU meters */}
      <section className="meters" aria-labelledby="meters-h">
        <div className="wrap">
          <h2 id="meters-h" data-reveal="mask">Levels in the green.</h2>
          <ul className="meter-grid" data-stagger="rise">
            {meters.map((m) => (
              <li key={m.l} className="meter" style={{ ["--a" as string]: m.a }}>
                <svg viewBox="0 0 200 120" aria-hidden="true">
                  <path d="M20 110 A80 80 0 0 1 180 110" className="m-track" />
                  <path d="M20 110 A80 80 0 0 1 180 110" className="m-fill" pathLength={1} />
                  {Array.from({ length: 11 }, (_, k) => {
                    const a = Math.PI - (k / 10) * Math.PI;
                    return <line key={k} x1={100 + Math.cos(a) * 66} y1={110 - Math.sin(a) * 66} x2={100 + Math.cos(a) * 74} y2={110 - Math.sin(a) * 74} className={k > 7 ? "m-tick hot" : "m-tick"} />;
                  })}
                  <line x1="100" y1="110" x2="100" y2="40" className="m-needle" />
                  <circle cx="100" cy="110" r="6" className="m-hub" />
                </svg>
                <strong>{m.v}</strong>
                <span>{m.l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. What we stand for, as a running ticker */}
      <section className="values" aria-label="What we stand for">
        <div className="ticker-big">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <div key={k} aria-hidden={k === 1}>
                {values.map((v) => <span key={v}>{v}<i>✦</i></span>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

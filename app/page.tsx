import Link from "next/link";
import { Arrow, Eyebrow, ServiceBanner, WorkStack } from "@/components/Blocks";
import HeroStory from "@/components/motion/HeroStory";
import Tunnel from "@/components/motion/Tunnel";
import { getWork } from "@/lib/work";
import { heroPills } from "@/lib/visuals";
import { clients, disciplines } from "@/lib/site";

export const revalidate = 60;

const STORY =
  "We start by listening. We get to know your station, your event and the feeling you want your audience to have. From there we shape a sound and a look that are yours alone.";

export default async function Home() {
  const work = (await getWork()).slice(0, 4);
  const words = STORY.split(/\s+/);
  let n = 0;

  return (
    <>
      <HeroStory words={words.length}>
        <header className="hero">
          <Tunnel n={34} seed={11} id="hero" />
          <div className="layer a">
            <div>
              <h1>Creating new<br />experiences</h1>
              <p className="sub">
                Koodh Media Group makes audio branding for radio and photographs festivals and live events, from the
                stage and from the air. We help stations and events sound and look unforgettable.
              </p>
              <div dangerouslySetInnerHTML={{ __html: heroPills }} />
              <div className="actions">
                <a className="btn white" href="#contact">Let’s talk <Arrow /></a>
                <a className="btn glass" href="#work">See our work</a>
              </div>
            </div>
          </div>
          <div className="layer b">
            <p className="say">
              {words.map((w, i) => <span key={i} style={{ ["--i" as string]: i }}>{w} </span>)}
            </p>
            <div className="tag">
              <Eyebrow>How we work</Eyebrow>
              <div className="big">Made to<br />remember.</div>
            </div>
          </div>
          <div className="hero-foot"><span /><span className="scrollhint"><i />Scroll</span></div>
        </header>
      </HeroStory>

      <section className="trust" aria-labelledby="trust-h">
        <div className="wrap">
          <div className="trust-in" data-reveal="tilt">
            <div className="trust-t">
              <Eyebrow>Trusted by</Eyebrow>
              <h2 id="trust-h" className="h3">Radio stations and events that trust our sound and images</h2>
              <p>From on-air branding for regional radio to photography on festival stages.</p>
            </div>
            <div className="trust-l four" data-stagger="scale">
              {clients.map((c) => (
                <figure key={c.name}><img src={c.logo} alt={c.name} style={{ height: c.h }} loading="lazy" /></figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" style={{ paddingBottom: "clamp(40px,6vw,80px)" }} aria-labelledby="work-h">
        <div className="wrap head">
          <div data-reveal="clip"><Eyebrow>Selected work</Eyebrow><h2 id="work-h">Our recent <em>work.</em></h2></div>
          <p className="lead" data-reveal="blur">
            Real audio branding and photography for radio stations, festivals and live events across the Netherlands and Belgium.{" "}
            <Link className="news-all" href="/work">All work →</Link>
          </p>
        </div>
        <WorkStack items={work} />
      </section>

      <section id="services" style={{ paddingTop: 0 }} aria-labelledby="services-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="left"><Eyebrow>What we do</Eyebrow><h2 id="services-h">Sound and <em>images.</em></h2></div>
            <p className="lead" data-reveal="right">
              Two things, done with the same passion: we give radio stations and brands a signature sound, and we capture live events and people in striking images.
            </p>
          </div>
        </div>
        <div className="svstack">
          {disciplines.flatMap((d) => d.banners.map((b) => <ServiceBanner key={b.title} b={b} d={d} i={n++} />))}
        </div>
      </section>

      <section className="about" id="about" aria-labelledby="about-h">
        <div className="wrap">
          <div className="head">
            <div data-reveal="left"><Eyebrow>What we stand for</Eyebrow><h2 id="about-h">Sound that fits, <em>images that stay.</em></h2></div>
            <p className="lead" data-reveal="right">
              Whether it’s a full imaging pack, a set of jingles or a weekend of festival photography, we work fast, stay on brand and deliver on time, so you can focus on the show.
            </p>
          </div>
          <div className="stats" data-stagger="scale">
            <div><strong data-count="150" data-suffix="+">150+</strong><span>Jingles &amp; sweepers produced</span></div>
            <div><strong data-count="3000" data-suffix="+">3000+</strong><span>Event &amp; festival shots</span></div>
            <div><strong data-count="2">2</strong><span>Countries, NL &amp; BE</span></div>
            <div><strong data-count="15" data-suffix="+">15+</strong><span>Years in audio branding &amp; photography</span></div>
          </div>
          <div className="vals four" data-stagger="up">
            <div><small>01</small><h3 className="h4">Made to remember</h3><span>Every moment gets a sound that fits and an image that fits.</span></div>
            <div><small>02</small><h3 className="h4">We fit your brand</h3><span>We make your jingle, promo or sweeper as if we were part of your team.</span></div>
            <div><small>03</small><h3 className="h4">Bringing the energy</h3><span>We live for the perfect hit, something you’ve never seen or heard quite like this before.</span></div>
            <div><small>04</small><h3 className="h4">Always on time</h3><span>You want to tell the story right after it happens. We make sure the photos and the audio are ready when you need them.</span></div>
          </div>
        </div>
      </section>
    </>
  );
}

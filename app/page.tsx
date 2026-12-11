import Image from "next/image";
import Link from "next/link";
import WorkCard from "@/components/WorkCard";
import { getWork, localPhoto } from "@/lib/work";
import { clients, site } from "@/lib/site";

export const revalidate = 60;

const BARS = [18, 42, 30, 64, 52, 80, 38, 70, 94, 60, 44, 76, 100, 58, 36, 72, 48, 88, 62, 40, 54, 30, 66, 46, 24, 50, 34, 20];

export default async function Home() {
  const work = (await getWork()).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>We give radio stations their sound and capture live events as they felt.</h1>
          <p className="lead">
            Koodh Media Group makes jingles, sweepers and promos for radio, and photographs festivals,
            concerts and events, from the front of the stage and from the air.
          </p>
        </div>

        <div className="wrap doors">
          <Link href="/audio-branding" className="door door-sound">
            <Image src="/img/work/ovb-studio.webp" alt="" fill priority sizes="(max-width: 860px) 100vw, 50vw" />
            <span className="door-shade" aria-hidden="true" />
            <span className="wave" aria-hidden="true">
              {BARS.map((h, i) => (
                <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 7) * -0.17}s` }} />
              ))}
            </span>
            <span className="door-text">
              <span className="door-kind">Sound</span>
              <span className="door-name">Audio branding</span>
              <span className="door-line">Jingles, sweepers, station IDs and promos</span>
            </span>
          </Link>
          <Link href="/photography" className="door door-image">
            <Image src="/img/work/festival-stage.webp" alt="" fill priority sizes="(max-width: 860px) 100vw, 50vw" />
            <span className="door-shade" aria-hidden="true" />
            <span className="door-text">
              <span className="door-kind">Images</span>
              <span className="door-name">Event photography</span>
              <span className="door-line">Festivals, concerts, live events and drone</span>
            </span>
          </Link>
        </div>

        <div className="wrap trust" aria-label="Clients">
          <p>Trusted by radio stations and events</p>
          <ul>
            {clients.map((c) => (
              <li key={c.name}>
                <Image src={c.logo} alt={c.name} width={c.w} height={c.h} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="work-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="work-h">Recent work</h2>
            <Link className="link" href="/work">All work</Link>
          </div>
          <div className="work-grid">
            {work.map((w, i) => (
              <WorkCard key={w.id} item={w} large={i === 0} fallback={localPhoto[w.slug]} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="how-h">
        <div className="wrap split">
          <div>
            <h2 id="how-h">How a project goes</h2>
            <p className="lead">
              Whether it’s a full imaging package or a weekend of festival photos: we work fast, stay on brand
              and deliver on time, so you can focus on the show.
            </p>
          </div>
          <ol className="steps">
            <li>
              <h3>You reach out</h3>
              <p>A short e-mail about your station, event or idea is enough.</p>
            </li>
            <li>
              <h3>We think along</h3>
              <p>We reply with honest advice, a quote and a clear next step.</p>
            </li>
            <li>
              <h3>We make it</h3>
              <p>We write, record and mix your sound, or shoot and edit your event, and check in with you along the way.</p>
            </li>
            <li>
              <h3>You get it on time</h3>
              <p>Audio ready for air and edited photos ready to share while the moment is still fresh.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="about-h">
        <div className="wrap split">
          <h2 id="about-h">Sound that fits, images that stay</h2>
          <div>
            <p className="lead">
              We’re a small team from {site.base}, working for radio stations, festivals and live events across the
              Netherlands and Belgium. We make your jingle, promo or sweeper as if we were part of your team.
            </p>
            <dl className="facts">
              <div><dt>Jingles and sweepers produced</dt><dd>150+</dd></div>
              <div><dt>Event and festival shots</dt><dd>3000+</dd></div>
              <div><dt>Years in audio and photography</dt><dd>15+</dd></div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

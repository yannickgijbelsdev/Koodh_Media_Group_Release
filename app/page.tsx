import Image from "next/image";
import Link from "next/link";
import PlayButton from "@/components/PlayButton";
import { getFirstAudio, isSafeImage } from "@/lib/clara";
import { getWork, localPhoto } from "@/lib/work";
import { disciplines, site } from "@/lib/site";

export const revalidate = 60;

export default async function Home() {
  const [items, sweeper] = await Promise.all([getWork(), getFirstAudio("grk-summer-onair-branding")]);
  // Projects that aren't shown as the two disciplines above
  const work = items
    .filter((w) => w.slug !== "grk-summer-onair-branding")
    .map((w) => ({ ...w, src: isSafeImage(w.image_url) ? w.image_url : localPhoto[w.slug] }))
    .filter((w) => w.src)
    .slice(0, 3);
  const [audio, photo] = disciplines;

  return (
    <>
      {/* Scroll through a small screen into the studio, onto the stage and through our projects */}
      <section className="portal" data-progress="pin" data-portal style={{ ["--n" as string]: work.length + 3 }} aria-labelledby="intro-h">
        <div className="portal-stick">
          <div className="scene scene-intro" data-scene>
            <div className="wrap intro">
              <h1 id="intro-h">Sound for radio. Images of live events.</h1>
              <div className="intro-side">
                <p>We make jingles, sweepers and promos for radio stations, and photograph festivals and concerts, from the stage and from the air.</p>
                <p className="intro-links">
                  <a href={`mailto:${site.email}`}>Let’s talk</a>
                  <Link href="/work">See the work</Link>
                </p>
              </div>
            </div>
          </div>

          <div className="scene scene-photo first" data-scene>
            <Image src={audio.photo} alt="Presenter at the mixing desk during a live GRK broadcast" fill sizes="100vw" priority />
            <div className="scene-cap wrap">
              <h2>{audio.name}</h2>
              <p>{audio.line}</p>
              <p className="cap-links">
                {sweeper && <PlayButton src={sweeper} label="Listen to GRK’s summer imaging" />}
                <Link href={`/${audio.slug}`}>More about audio branding</Link>
              </p>
            </div>
          </div>

          <div className="scene scene-photo" data-scene>
            <Image src={photo.photo} alt="Performers on a festival stage under bright stage lights" fill sizes="100vw" />
            <div className="scene-cap wrap">
              <h2>{photo.name}</h2>
              <p>{photo.line}</p>
              <p className="cap-links"><Link href={`/${photo.slug}`}>More about photography</Link></p>
            </div>
          </div>

          {work.map((w) => (
            <div className="scene scene-photo" data-scene key={w.id}>
              <Image src={w.src!} alt="" fill sizes="100vw" />
              <div className="scene-cap wrap">
                <h2>{w.title.replace(" - ", " – ")}</h2>
                <p className="cap-links"><Link href={`/nieuws/${w.slug}`}>View the project</Link></p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="disc" aria-label="What we do">
        <div className="wrap disc-grid">
          {disciplines.map((d) => (
            <div key={d.slug} data-reveal="fade">
              <h2>{d.name}</h2>
              <p className="disc-intro">{d.intro}</p>
              <ul>{d.banners.flatMap((b) => b.points).slice(0, 6).map((p) => <li key={p}>{p}</li>)}</ul>
              <Link href={`/${d.slug}`}>More about {d.name.toLowerCase()}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="statement" data-progress="view" aria-label="About us">
        <div className="wrap">
          <p>
            More than 150 jingles and sweepers, over 3000 festival shots and fifteen years behind the desk and the camera.
            We’re a small team from {site.base}, working for radio stations and events across the Netherlands and Belgium.
          </p>
          <p className="statement-links"><Link href="/work">See all work</Link></p>
        </div>
      </section>
    </>
  );
}

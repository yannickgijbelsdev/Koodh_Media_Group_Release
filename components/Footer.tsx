import Link from "next/link";
import Tunnel from "./motion/Tunnel";
import { arrow, beak, pattern } from "@/lib/visuals";
import { disciplines, site } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="foot" id="contact">
        <Tunnel n={22} seed={29} speed={90} />
        <div className="wrap center">
          <span className="eyebrow" dangerouslySetInnerHTML={{ __html: `${beak} Contact` }} />
          <h2 data-reveal="blur">Let’s start a<br />conversation.</h2>
          <div className="who" data-reveal="up">
            Got a station to brand or an event to capture? Drop us a line and we’ll get back to you. Real people, no ticket numbers.
          </div>
          <div className="actions" data-reveal="scale">
            <a className="btn white" href={`mailto:${site.email}`}>Send an e-mail <span className="go" dangerouslySetInnerHTML={{ __html: arrow }} /></a>
          </div>
          <div className="next" data-stagger="up">
            <div><small>01</small><b>You reach out</b><span>A short e-mail about your station, event or idea is enough.</span></div>
            <div><small>02</small><b>We think along</b><span>We reply with honest advice and a clear next step.</span></div>
            <div><small>03</small><b>We get to work</b><span>Once it clicks, we turn the plan into sound and images.</span></div>
          </div>
        </div>
        <div dangerouslySetInnerHTML={{ __html: pattern }} />
        <div className="linkbar">
          <a href={`mailto:${site.email}`}><span>General enquiries</span><span aria-hidden="true">↗</span></a>
          <Link href="/audio-branding"><span>Audio &amp; imaging</span><span aria-hidden="true">↗</span></Link>
          <Link href="/photography"><span>Photography</span><span aria-hidden="true">↗</span></Link>
          <span><span>KVK {site.kvk}</span></span>
        </div>
      </footer>
      <nav className="sitemap" aria-label="Footer">
        {disciplines.map((d) => <Link key={d.slug} href={`/${d.slug}`}>{d.name}</Link>)}
        <Link href="/work">Selected work</Link>
        <a href={site.koodhUrl}>Koodh: websites, Microsoft 365 and networks</a>
        <span>Based in {site.base}, working across the Netherlands and Belgium</span>
      </nav>
    </>
  );
}

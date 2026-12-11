import Link from "next/link";
import { disciplines, site } from "@/lib/site";

const RING = "LET’S START A CONVERSATION • SOUND • IMAGES • ";

/** Contact: a big record button with text turning around it. */
export default function Footer() {
  return (
    <footer className="ftr" id="contact" data-progress="enter">
      <div className="wrap ftr-top">
        <div>
          <h2 className="ftr-title" data-reveal="mask">Got a station to brand or an event to capture?</h2>
          <p className="ftr-lead" data-reveal="rise">Drop us a line and we’ll get back to you. Real people, no ticket numbers.</p>
          <ol className="ftr-steps" data-stagger="rise">
            <li><b>You reach out.</b> A short e-mail about your station, event or idea is enough.</li>
            <li><b>We think along.</b> We reply with honest advice and a clear next step.</li>
            <li><b>We get to work.</b> Once it clicks, we turn the plan into sound and images.</li>
          </ol>
        </div>
        <a className="rec" href={`mailto:${site.email}`} aria-label={`Send an e-mail to ${site.email}`}>
          <svg viewBox="0 0 300 300" className="rec-ring" aria-hidden="true">
            <defs><path id="ring" d="M150 150 m-118 0 a118 118 0 1 1 236 0 a118 118 0 1 1 -236 0" /></defs>
            <text><textPath href="#ring">{RING}{RING}</textPath></text>
          </svg>
          <span className="rec-btn" aria-hidden="true"><i /></span>
          <span className="rec-label">Send an e-mail</span>
        </a>
      </div>
      <div className="wrap ftr-grid">
        <div>
          <p className="ftr-h">What we do</p>
          <ul>{disciplines.map((d) => <li key={d.slug}><Link className="ul" href={`/${d.slug}`}>{d.name}</Link></li>)}<li><Link className="ul" href="/work">Selected work</Link></li></ul>
        </div>
        <div>
          <p className="ftr-h">Contact</p>
          <ul><li><a className="ul" href={`mailto:${site.email}`}>{site.email}</a></li><li>Based in {site.base}, working across the Netherlands and Belgium</li></ul>
        </div>
        <div>
          <p className="ftr-h">Part of Koodh</p>
          <ul><li><a className="ul" href={site.koodhUrl}>Koodh: websites, Microsoft 365 and networks</a></li></ul>
        </div>
      </div>
      <p className="wrap ftr-legal">© {new Date().getFullYear()} Koodh Media Group · {site.tagline} · KVK {site.kvk}</p>
    </footer>
  );
}

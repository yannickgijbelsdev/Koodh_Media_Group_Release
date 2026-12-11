import Link from "next/link";
import { disciplines, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr" id="contact">
      <div className="wrap">
        <div className="ftr-cta">
          <h2>Got a station to brand or an event to capture?</h2>
          <p>Send a short e-mail about your station, event or idea. You’ll get honest advice and a clear next step from a real person.</p>
          <a className="ftr-mail" href={`mailto:${site.email}`}>Send us an e-mail</a>
        </div>
        <div className="ftr-grid">
          <div>
            <p className="ftr-h">What we do</p>
            <ul>
              {disciplines.map((d) => (
                <li key={d.slug}><Link href={`/${d.slug}`}>{d.name}</Link></li>
              ))}
              <li><Link href="/work">Selected work</Link></li>
            </ul>
          </div>
          <div>
            <p className="ftr-h">Contact</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>Based in {site.base}, working across the Netherlands and Belgium</li>
            </ul>
          </div>
          <div>
            <p className="ftr-h">Part of Koodh</p>
            <ul>
              <li><a href={site.koodhUrl}>Koodh: websites, Microsoft 365 and networks</a></li>
            </ul>
          </div>
        </div>
        <p className="ftr-legal">© {new Date().getFullYear()} Koodh Media Group. {site.tagline}. KVK {site.kvk}</p>
      </div>
    </footer>
  );
}

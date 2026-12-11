import Link from "next/link";
import { disciplines, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr" id="contact">
      <div className="wrap">
        <h2 className="ftr-title" data-reveal="fade">Got a station to brand or an event to capture?</h2>
        <a className="ftr-mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p className="ftr-note">A short e-mail is enough. You’ll get honest advice and a clear next step from a real person.</p>
        <div className="ftr-cols">
          <ul>{disciplines.map((d) => <li key={d.slug}><Link href={`/${d.slug}`}>{d.name}</Link></li>)}<li><Link href="/work">Selected work</Link></li></ul>
          <ul><li>Based in {site.base}</li><li>Working across the Netherlands and Belgium</li><li>KVK {site.kvk}</li></ul>
          <ul><li><a href={site.koodhUrl}>Koodh: websites, Microsoft 365 and networks</a></li></ul>
        </div>
        <p className="ftr-legal">© {new Date().getFullYear()} Koodh Media Group</p>
      </div>
    </footer>
  );
}

import BigLogo from "./BigLogo";
import Link from "next/link";
import { CookieBanner, CookieSettings } from "./Consent";
import { href, type Lang } from "@/lib/i18n";
import { services, site } from "@/lib/site";
import { ui } from "@/lib/ui";

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div>
          <p className="ftr-tag">Koodh Media Group</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <ul>{services.map((s) => <li key={s.id}><Link href={href(lang, `/services/${s.slug}`)}>{s.name[lang]}</Link></li>)}</ul>
        <ul>
          <li><Link href={href(lang, "/work")}>{ui.work[lang]}</Link></li>
          <li><Link href={href(lang, "/nieuws")}>{ui.news[lang]}</Link></li>
          <li><Link href={href(lang, "/contact")}>{ui.contact[lang]}</Link></li>
        </ul>
        <ul>
          <li><a href={site.koodhUrl}>Koodh</a></li>
          <li><span className="ftr-sub">{lang === "nl" ? "Websites, Clara en software" : "Websites, Clara and software"}</span></li>
        </ul>
      </div>
      <div className="wrap"><BigLogo /></div>
      <div className="wrap ftr-legal">
        <span>© {new Date().getFullYear()} Koodh Media Group</span><span>{site.address.street}, {site.address.postalCode} {site.address.city}*</span><span>KVK {site.kvk}</span><Link href={href(lang, "/cookies")}>{lang === "nl" ? "Cookiebeleid" : "Cookie policy"}</Link><CookieSettings lang={lang} />
      </div>
      <p className="wrap ftr-note">* {lang === "nl" ? `Op dit adres kun je niet langskomen en word je niet verder geholpen. We helpen je enkel per mail, via ${site.email}.` : `You cannot visit this address and will not be helped there. We only help you by e-mail, at ${site.email}.`}</p>
      <CookieBanner lang={lang} />
    </footer>
  );
}

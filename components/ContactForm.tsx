"use client";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

const tx = {
  name: { en: "Your name", nl: "Je naam" },
  email: { en: "Your e-mail address", nl: "Je e-mailadres" },
  msg: { en: "How can we help?", nl: "Waarmee kunnen we helpen?" },
  send: { en: "Send message", nl: "Bericht versturen" },
  busy: { en: "Sending", nl: "Bezig met versturen" },
  ok: { en: "Message sent. We’ll reply by e-mail.", nl: "Bericht verstuurd. We antwoorden je per mail." },
  err: { en: "Your message has not been sent. Use your own e-mail program instead:", nl: "Je bericht is niet verstuurd. Gebruik in plaats daarvan je eigen mailprogramma:" },
  open: { en: "Open this message as an e-mail to", nl: "Open dit bericht als mail naar" },
  bad: { en: "Fill in all three fields, with a valid e-mail address.", nl: "Vul alle drie de velden in, met een geldig e-mailadres." },
};
const starts: Record<string, { en: string; nl: string }> = {
  audio: { en: "I’d like to talk about audio branding for our station: ", nl: "Ik wil het graag hebben over audio branding voor onze zender: " },
  photo: { en: "I’d like a photographer for our event: ", nl: "Ik zoek een fotograaf voor ons evenement: " },
  drone: { en: "I’d like drone footage of: ", nl: "Ik wil graag dronebeelden van: " },
};

export default function ContactForm({ lang }: { lang: Lang }) {
  const [f, setF] = useState({ name: "", email: "", message: "", company: "" });
  const [state, setState] = useState<"" | "busy" | "ok" | "err" | "bad">("");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const pre = (q.get("msg") ?? "").slice(0, 1200);
    if (pre) { setF((v) => (v.message ? v : { ...v, message: pre })); return; }
    const start = starts[q.get("topic") ?? ""];
    if (start) setF((v) => (v.message ? v : { ...v, message: start[lang] + (q.get("station") ?? "").slice(0, 60) }));
  }, [lang]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.message.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) return setState("bad");
    setState("busy");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, lang }) });
      setState(r.ok ? "ok" : "err");
    } catch { setState("err"); }
  }
  if (state === "ok") return <p className="form-ok" role="status">{tx.ok[lang]}</p>;
  return (
    <form className="form" onSubmit={send} noValidate>
      <label htmlFor="c-name">{tx.name[lang]}</label>
      <input id="c-name" value={f.name} onChange={set("name")} autoComplete="name" maxLength={100} required />
      <label htmlFor="c-email">{tx.email[lang]}</label>
      <input id="c-email" type="email" value={f.email} onChange={set("email")} autoComplete="email" maxLength={200} required />
      <label htmlFor="c-msg">{tx.msg[lang]}</label>
      <textarea id="c-msg" rows={5} value={f.message} onChange={set("message")} maxLength={4000} required />
      <div className="trap" aria-hidden="true"><label htmlFor="c-co">Company</label><input id="c-co" tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} /></div>
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? tx.busy[lang] : tx.send[lang]}</button>
      <div role="alert">
        {state === "bad" && <p className="form-err">{tx.bad[lang]}</p>}
        {state === "err" && <p className="form-err">{tx.err[lang]} <a href={`mailto:${site.email}?subject=${encodeURIComponent("Koodh Media Group")}&body=${encodeURIComponent(`${f.message}\n\n${f.name}`)}`}>{tx.open[lang]} {site.email}</a></p>}
      </div>
    </form>
  );
}

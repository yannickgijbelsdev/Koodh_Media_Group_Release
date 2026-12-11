import Link from "next/link";
import Words from "@/components/Words";

export default function NotFound() {
  return (
    <section className="art-head" style={{ minHeight: "70vh" }}>
      <div className="wrap">
        <p className="crumbs">404 · Signal lost</p>
        <h1><Words text="This page is off air." /></h1>
        <p style={{ marginTop: 20, color: "var(--muted)" }}>The link may be old or mistyped. Have a look at our recent work instead.</p>
        <div style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
          <Link className="btn btn-grad" href="/work">See our work</Link>
          <Link className="btn btn-ghost" href="/">Go to the homepage</Link>
        </div>
      </div>
    </section>
  );
}

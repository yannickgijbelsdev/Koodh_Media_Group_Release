import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero nf">
      <div className="wrap">
        <h1>This page doesn’t exist</h1>
        <p className="lead">The link may be old or mistyped. Have a look at our recent work instead.</p>
        <div className="actions">
          <Link className="btn btn-grad" href="/work">See our work</Link>
          <Link className="btn btn-ghost" href="/">Go to the homepage</Link>
        </div>
      </div>
    </section>
  );
}

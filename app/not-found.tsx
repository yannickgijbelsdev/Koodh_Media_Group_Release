import Link from "next/link";
import { Arrow, PageHead } from "@/components/Blocks";

export default function NotFound() {
  return (
    <PageHead crumbs={[{ href: "/", label: "Home" }, { label: "404" }]} title="This page doesn’t exist." lead="The link may be old or mistyped. Have a look at our recent work instead." seed={404}>
      <div className="actions">
        <Link className="btn white" href="/work">See our work <Arrow /></Link>
        <Link className="btn glass" href="/">Go to the homepage</Link>
      </div>
    </PageHead>
  );
}

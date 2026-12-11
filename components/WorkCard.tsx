import Image from "next/image";
import Link from "next/link";
import { isSafeImage, type ClaraItem } from "@/lib/clara";

export default function WorkCard({ item, large = false, fallback }: { item: ClaraItem; large?: boolean; fallback?: string }) {
  const src = isSafeImage(item.image_url) ? item.image_url : fallback;
  return (
    <article className={`wc${large ? " wc-lg" : ""}`}>
      <Link href={`/nieuws/${item.slug}`} className="wc-link">
        {src ? (
          <Image src={src} alt="" fill sizes={large ? "(max-width: 760px) 100vw, 66vw" : "(max-width: 760px) 100vw, 33vw"} />
        ) : null}
        <span className="wc-shade" aria-hidden="true" />
        <h3>{item.title}</h3>
      </Link>
    </article>
  );
}

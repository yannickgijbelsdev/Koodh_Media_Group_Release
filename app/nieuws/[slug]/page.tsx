import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import AudioPlayers from "@/components/AudioPlayers";
import Words from "@/components/Words";
import JsonLd from "@/components/JsonLd";
import { getArticle, getNews, isSafeImage, plainText } from "@/lib/clara";
import { cleanArticleHtml } from "@/lib/sanitize";
import { site } from "@/lib/site";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  const description = a.excerpt || plainText((a.body ?? "").replace(/<p class="clara-image-credit">[\s\S]*?<\/p>/g, ""), 158);
  const image = isSafeImage(a.image_url) ? [{ url: a.image_url, alt: a.title }] : undefined;
  return {
    title: a.title,
    description,
    alternates: { canonical: `/nieuws/${a.slug}` },
    openGraph: { type: "article", title: a.title, description, url: `/nieuws/${a.slug}`, publishedTime: a.published_at, images: image },
    twitter: { card: "summary_large_image", title: a.title, description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  // Requests by id (old links) go to the readable URL
  if (a.slug && a.slug !== slug) permanentRedirect(`/nieuws/${a.slug}`);

  const caption = a.image_caption_html ? cleanArticleHtml(a.image_caption_html) : "";
  let body = cleanArticleHtml(a.body ?? "");
  // The image credit is shown under the hero photo; drop the duplicate at the top of the body
  if (caption) body = body.replace(/^\s*<p class="clara-image-credit">[\s\S]*?<\/p>/, "");
  const tags = (a.tags ?? []).map((t) => (typeof t === "string" ? t : t.name ?? "")).filter(Boolean);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: a.title,
          datePublished: a.published_at,
          image: isSafeImage(a.image_url) ? [a.image_url] : undefined,
          mainEntityOfPage: `${site.url}/nieuws/${a.slug}`,
          publisher: { "@id": `${site.url}/#org` },
          author: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <span className="read-bar" aria-hidden="true" />
      <article className="article">
        <header className="art-head wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/work">Work</Link></nav>
          <h1><Words text={a.title} /></h1>
          {tags.length > 0 && <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>}
        </header>
        {isSafeImage(a.image_url) && (
          <figure className="art-figure">
            <Image src={a.image_url} alt={a.title} width={1600} height={1000} priority sizes="(max-width: 1180px) 100vw, 1180px" />
            {caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}
          </figure>
        )}
        <div className="art-body">
          <div id="art-body" dangerouslySetInnerHTML={{ __html: body }} />
          <AudioPlayers target="art-body" />
          <p className="art-foot"><Link className="ul" href="/work">More work</Link></p>
        </div>
      </article>
    </>
  );
}

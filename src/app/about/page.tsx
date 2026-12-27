import "../guide-sources.css";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTitle, SectionTitle } from "@/components/guide/Guide";

export const metadata: Metadata = pageMetadata({
  title: "About the guide",
  description: "A personal Kyoto field guide by JJ: how to choose a walk, how places are documented, and where the photographs come from.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="wrap page">
      <PageTitle label="A note from JJ" title="Leave room for Kyoto." ja="このガイドについて"
        description="A personal guide to a city best explored one neighborhood at a time, with somewhere to stop along the way." />
      <section className="about-spread">
        <div className="about-copy">
          <p className="eyebrow">01 / How to use it</p>
          <h2>One area. A short list.</h2>
          <p>Start with a neighborhood or a single place. The half-day walks offer an order for the stops, but they are not reservations or minute-by-minute itineraries. Save the places you like, rearrange them in My walk, and check distances before heading out.</p>
          <div className="actions">
            <Link className="button" href="/neighborhoods">Pick a neighborhood</Link>
            <Link className="textlink" href="/plan">Open my walk →</Link>
          </div>
        </div>
        <figure>
          <div className="picture about-photo">
            <Image src="/images/field-notes/ginkakuji-rain.jpg" alt="Rain and mist over Kyoto’s Ginkaku-ji grounds" fill sizes="(max-width: 760px) 90vw, 43vw" className="object-cover" />
          </div>
          <figcaption className="byline">Ginkaku-ji, Kyoto · Photograph by JJ</figcaption>
        </figure>
      </section>

      <section className="about-method">
        <SectionTitle label="02 / The fine print" title="What the guide can tell you" />
        <div className="about-rules">
          <article><h3>Practical details</h3><p>Addresses, opening hours and other notes come from the guide’s sources. They can change. Use the shop website or map link on each entry for the latest information.</p></article>
          <article><h3>Real venue photography</h3><p>Images attached to a place show that venue, its grounds, or food or drink photographed there. Older photos and product views are identified when applicable. The source and reuse terms are linked in the credits.</p><Link className="textlink" href="/photo-credits">See image sources →</Link></article>
          <article><h3>Illustrated entries</h3><p>Where a reusable photograph is unavailable, a labeled AI illustration depicts a detail from the entry. It is an interpretation, not a record of a shopfront or a reliable guide to the current layout.</p><Link className="textlink" href="/places">Search the directory →</Link></article>
        </div>
      </section>
    </div>
  );
}

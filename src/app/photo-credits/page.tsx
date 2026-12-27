import "../guide-sources.css";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle, SectionTitle } from "@/components/guide/Guide";
import { VenuePhoto, VenuePhotoCredit } from "@/components/media/VenuePhoto";
import { IllustrationLabel, VenueVisual, VenueVisualCredit } from "@/components/media/VenueVisual";
import { places } from "@/data/places";
import { directory } from "@/lib/field-guide";
import { getVenuePhoto, getExtraVenuePhotos, venuePhotos } from "@/lib/venue-photos";
import { getVenueVisual } from "@/lib/venue-visuals";

export const metadata: Metadata = pageMetadata({
  title: "Image credits",
  description: "Photographers, reuse licenses and references for the illustrated entries in Kyoto by JJ.",
  path: "/photo-credits",
});

export default function PhotoCreditsPage() {
  const photoCount = directory.filter(p => getVenuePhoto(p.slug)).length;
  const illustrated = directory.filter(p => getVenueVisual(p.slug)?.kind==="illustration");
  const bySlug = new Map(places.map(p => [p.slug,p]));
  const visible = new Map(directory.map(p => [p.slug,p]));
  return <div className="wrap page">
    <PageTitle label="Colophon / Images" title="Image credits" ja="写真と挿絵の出典"
      description={directory.length+" places in the directory. "+photoCount+" with high-resolution photography, "+illustrated.length+" with individually labeled AI illustrations."}/>
    <p className="credit-intro">The dates and captions tell you what each photograph shows. A historic photo is not a promise that a shop still looks the same. The Ginkaku-ji photograph is by JJ.</p>
    <div className="actions credit-links">
      <a className="textlink" href="#photographs">Photographs ↓</a>
      {!!illustrated.length&&<a className="textlink" href="#illustrations">Illustrations ↓</a>}
    </div>
    <section id="photographs">
      <SectionTitle label="Photographers & licenses" title="The photographs" href="/places" action="Browse places"/>
      <ul className="credit-grid">
        {Object.keys(venuePhotos).map(slug => <li key={slug} className="credit-entry" id={"credit-"+slug}>
          <div className="picture credit-thumb"><VenuePhoto slug={slug} sizes="(max-width: 760px) 42vw, 200px"/></div>
          <div className="credit-copy">
            <h3><Link href={"/places/"+slug}>{visible.get(slug)?.name ?? bySlug.get(slug)?.title ?? slug}</Link></h3>
            {!visible.has(slug)&&<p className="eyebrow">Archive entry</p>}
            <VenuePhotoCredit slug={slug} full/>
            {getExtraVenuePhotos(slug).map(record=><VenuePhotoCredit key={record.src} slug={slug} record={record} full/>)}
          </div>
        </li>)}
      </ul>
    </section>
    {!!illustrated.length&&<section className="chapter" id="illustrations">
      <SectionTitle label="Editorial artwork" title="The illustrations" href="/places" action="Browse places"/>
      <p className="credit-intro">These AI illustrations interpret a detail about each place. Their reference links provide context, not permission to reuse the original website’s images. For an up-to-date view, check the location on a map.</p>
      <ul className="credit-grid">
        {illustrated.map(({slug,name})=><li key={slug} className="credit-entry" id={"credit-"+slug}>
          <div className="picture credit-thumb"><VenueVisual slug={slug} compact/></div>
          <div className="credit-copy">
            <h3><Link href={"/places/"+slug}>{name}</Link></h3>
            <IllustrationLabel slug={slug}/>
            <VenueVisualCredit slug={slug} className="byline" full/>
          </div>
        </li>)}
      </ul>
    </section>}
    <Link className="textlink" href="/places">Back to the place directory →</Link>
  </div>;
}

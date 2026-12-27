import Image from "next/image";
import Link from "next/link";
import { VenuePhoto, VenuePhotoCredit, VenuePhotoLabel } from "./VenuePhoto";
import { getVenueVisual } from "@/lib/venue-visuals";

const label = "AI illustration · not a photograph";

/** The full disclosure in words, for the credits page. */
export function IllustrationLabel({slug}:{slug:string}) {
  if (getVenueVisual(slug)?.kind !== "illustration") return null;
  return <span className="illustration-label">{label}</span>;
}

/**
 * Every AI illustration carries a small mark in its corner, so it is never
 * taken for a photograph. The alt text gives the same disclosure to screen
 * readers; the credits page explains the references.
 */
export function VenueVisual({slug, sizes, priority=false, eager=false, fit="cover", compact=false, photoLabel=false}:{
  slug:string; sizes?:string; priority?:boolean; eager?:boolean; fit?:"cover"|"contain"; compact?:boolean; photoLabel?:boolean;
}) {
  const visual = getVenueVisual(slug);
  if (!visual) return null;
  if (visual.kind==="photo") return <>
    <VenuePhoto slug={slug} sizes={sizes} priority={priority} eager={eager} fit={fit}/>
    {photoLabel&&<VenuePhotoLabel slug={slug}/>}
  </>;
  return <>
    <Image src={visual.src} alt={label+": "+visual.alt} className="venue-illustration"
      fill unoptimized preload={priority} loading={!priority && eager ? "eager" : undefined} style={{objectFit:fit}} />
    <span className="ai-mark" aria-hidden="true" title={label}>{compact ? "AI" : "AI illustration"}</span>
  </>;
}

/** Caption line for a venue image. `full` gives the credits page its long notes and references. */
export function VenueVisualCredit({slug,className,full=false}:{slug:string;className?:string;full?:boolean}) {
  const visual = getVenueVisual(slug);
  if (!visual) return null;
  if (visual.kind==="photo") return <VenuePhotoCredit slug={slug} className={className} full={full}/>;
  if (!full) return <p className={"illustration-credit "+(className||"")}>
    AI illustration, not a photograph · <Link href={"/photo-credits#credit-"+slug}>About this image</Link>
  </p>;
  return <div className={"illustration-credit "+(className||"")}>
    <p>{visual.note}</p>
    {/^https?:\/\//i.test(visual.sourceUrl)&&<a href={visual.sourceUrl} target="_blank" rel="noreferrer">Reference for this illustration ↗</a>}
  </div>;
}

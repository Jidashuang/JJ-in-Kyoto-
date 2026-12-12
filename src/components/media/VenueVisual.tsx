import Image from "next/image";
import { VenuePhoto, VenuePhotoCredit, VenuePhotoLabel } from "./VenuePhoto";
import { getVenueVisual } from "@/lib/venue-visuals";

const label = "AI illustration · not a photograph";

export function IllustrationLabel({slug}:{slug:string}) {
  if (getVenueVisual(slug)?.kind !== "illustration") return null;
  return <span className="illustration-label">{label}</span>;
}

/**
 * Full-size cards carry their own disclosure. Narrow thumbnails use an adjacent
 * label in their text column so it wraps without obscuring the illustration.
 */
export function VenueVisual({slug, sizes, priority=false, fit="cover", compact=false, photoLabel=false}:{
  slug:string; sizes?:string; priority?:boolean; fit?:"cover"|"contain"; compact?:boolean; photoLabel?:boolean;
}) {
  const visual = getVenueVisual(slug);
  if (!visual) return null;
  if (visual.kind==="photo") return <>
    <VenuePhoto slug={slug} sizes={sizes} priority={priority} fit={fit}/>
    {photoLabel&&<VenuePhotoLabel slug={slug}/>}
  </>;
  return <>
    <Image src={visual.src} alt={label+": "+visual.alt} className="venue-illustration"
      fill unoptimized preload={priority} style={{objectFit:fit}} />
    {!compact&&<IllustrationLabel slug={slug}/>}
  </>;
}

export function VenueVisualCredit({slug,className}:{slug:string;className?:string}) {
  const visual = getVenueVisual(slug);
  if (!visual) return null;
  if (visual.kind==="photo") return <VenuePhotoCredit slug={slug} className={className}/>;
  return <div className={"illustration-credit "+(className||"")}>
    <p>{visual.note}</p>
    {/^https?:\/\//i.test(visual.sourceUrl)&&<a href={visual.sourceUrl} target="_blank" rel="noreferrer">Reference for this illustration ↗</a>}
  </div>;
}

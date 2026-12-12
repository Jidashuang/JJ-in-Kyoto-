import Image from "next/image";
import { getVenuePhoto, photoPresentation, type VenuePhotoRecord } from "@/lib/venue-photos";
import { cn } from "@/lib/utils";

export function VenuePhoto({slug, alt, className, sizes, priority = false, fit = "cover"}: {
  slug: string; alt?: string; className?: string; sizes?: string; priority?: boolean; fit?: "cover" | "contain";
}) {
  const photo = getVenuePhoto(slug);
  if (!photo) {
    return <span className={cn("absolute inset-0 grid place-items-center bg-muted p-4 text-center text-sm text-muted-foreground", className)}>No cleared venue photo yet</span>;
  }
  return <Image src={photo.src} alt={photo.alt || alt || ""} fill sizes={sizes ?? "(max-width: 720px) 92vw, 40vw"} preload={priority} className={className} style={{objectFit:fit,objectPosition:fit==="contain"?"center":photoPresentation(slug).position}} />;
}

export function VenuePhotoCredit({slug, record, className}: {slug: string; record?: VenuePhotoRecord; className?: string}) {
  const photo = record ?? getVenuePhoto(slug);
  if (!photo) return null;
  return <p className={cn("venue-photo-credit text-xs leading-relaxed text-muted-foreground", className)}>
    Venue photo: {photo.creatorUrl ? <>
      <a className="underline underline-offset-2" href={photo.creatorUrl} target="_blank" rel="noopener">{photo.creator}</a>
      {" / "}<a className="underline underline-offset-2" href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.sourceName ?? "Source"}</a>
    </> : <a className="underline underline-offset-2" href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.creator} / {photo.sourceName ?? "Wikimedia Commons"}</a>}
    {" · "}<a className="underline underline-offset-2" href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
    {" · "}{photo.note ?? "Web-size copy; display may crop."}
  </p>;
}

export function VenuePhotoLabel({slug}:{slug:string}){
  return getVenuePhoto(slug) ? <span className="photo-type">{photoPresentation(slug).label}</span> : null;
}

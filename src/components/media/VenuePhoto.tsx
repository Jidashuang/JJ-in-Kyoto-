import Image from "next/image";
import { displayNote, getVenuePhoto, photoPlaceholder, photoPresentation, type VenuePhotoRecord } from "@/lib/venue-photos";
import { cn } from "@/lib/utils";

/**
 * `priority` preloads the one image that is the page's largest paint; `eager`
 * starts loading a few above-the-fold cards without preloading them.
 */
export function VenuePhoto({slug, alt, className, sizes, priority = false, eager = false, fit = "cover"}: {
  slug: string; alt?: string; className?: string; sizes?: string; priority?: boolean; eager?: boolean; fit?: "cover" | "contain";
}) {
  const photo = getVenuePhoto(slug);
  if (!photo) {
    return <span className={cn("absolute inset-0 grid place-items-center bg-muted p-4 text-center text-sm text-muted-foreground", className)}>No cleared venue photo yet</span>;
  }
  const blur = photoPlaceholder(photo.src);
  return <Image src={photo.src} alt={photo.alt || alt || ""} fill sizes={sizes ?? "(max-width: 720px) 92vw, 40vw"}
    preload={priority} loading={!priority && eager ? "eager" : undefined}
    placeholder={blur ? "blur" : "empty"} blurDataURL={blur}
    className={className} style={{objectFit:fit,objectPosition:fit==="contain"?"center":photoPresentation(slug).position}} />;
}

function Source({photo}: {photo: VenuePhotoRecord}) {
  return photo.creatorUrl ? <>
    <a className="underline underline-offset-2" href={photo.creatorUrl} target="_blank" rel="noopener">{photo.creator}</a>
    {" / "}<a className="underline underline-offset-2" href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.sourceName ?? "Source"}</a>
  </> : <a className="underline underline-offset-2" href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.creator} / {photo.sourceName ?? "Wikimedia Commons"}</a>;
}

/**
 * Beside a picture: one line with what it shows, who took it and the license.
 * `full` adds the photographer's own notes and file details, for the credits page.
 */
export function VenuePhotoCredit({slug, record, className, full = false}: {slug: string; record?: VenuePhotoRecord; className?: string; full?: boolean}) {
  const photo = record ?? getVenuePhoto(slug);
  if (!photo) return null;
  const license = <a className="underline underline-offset-2" href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>;
  if (full) return <p className={cn("venue-photo-credit text-xs leading-relaxed text-muted-foreground", className)}>
    Venue photo: <Source photo={photo}/>{" · "}{license}{photo.note && <>{" · "}{photo.note}</>}
  </p>;
  const shows = record ? displayNote(record.note) : photoPresentation(slug).label;
  return <p className={cn("venue-photo-credit text-xs leading-relaxed text-muted-foreground", className)}>
    {shows && <>{shows}{" · "}</>}Photo: <Source photo={photo}/>{" · "}{license}
  </p>;
}

export function VenuePhotoLabel({slug}:{slug:string}){
  return getVenuePhoto(slug) ? <span className="photo-type">{photoPresentation(slug).label}</span> : null;
}

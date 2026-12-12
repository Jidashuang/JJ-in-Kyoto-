import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {IllustrationLabel, VenueVisual} from "@/components/media/VenueVisual";
import {getVenueVisual} from "@/lib/venue-visuals";
import {isReference, kind, type Stop} from "@/lib/guide-format";
import {Save} from "./Planner";

export function JapaneseName({s}:{s:Stop}){
  return s.titleJa&&s.name!==s.titleJa?<span lang="ja" className="jp">{s.titleJa}</span>:null;
}

export function Entry({stop:s, row=false}:{stop:Stop;row?:boolean}){
  const visual=getVenueVisual(s.slug);
  return <article className={row?"entry as-row":"entry"}>
    <Link href={"/places/"+s.slug} className="entry-link">
      {visual&&<div className="picture"><VenueVisual slug={s.slug} compact={row} photoLabel={!row} sizes={row?"96px":"(max-width: 650px) 94vw, (max-width: 950px) 44vw, 30vw"}/>
      </div>}
      <div className="entry-copy">
        <p className="eyebrow">{isReference(s)?"Reference only":kind(s)} <span>·</span> {s.areaName}</p>
        <h3>{s.name}</h3><JapaneseName s={s}/>
        <div className="entry-note">{s.warning&&<p className="venue-warning">{s.warning}</p>}<p className="caption">{s.caption}</p></div>{row&&<IllustrationLabel slug={s.slug}/>}
      </div>
      {!row&&<ArrowUpRight className="angle" size={19}/>}
    </Link>
    {!isReference(s)&&<Save slug={s.slug} name={s.name}/>}
  </article>
}

// The full index stays available as a typographic directory; a missing image
// never becomes a blank photo card, an unrelated stock shot or a broken link.
export function Entries({items,compact=false}:{items:Stop[];compact?:boolean}){
  const gallery=compact?[]:items.filter(s=>getVenueVisual(s.slug));
  const plain=compact?items:items.filter(s=>!getVenueVisual(s.slug));
  return <>
    {!!gallery.length&&<div className="gallery">{gallery.map(s=><Entry stop={s} key={s.slug}/>)}</div>}
    {!!plain.length&&<div className="register">
      {!!gallery.length&&<p className="eyebrow more-entries">More in the directory</p>}
      {plain.map(s=><Entry stop={s} key={s.slug} row/>)}
    </div>}
  </>
}

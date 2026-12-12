import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {areas} from "@/lib/field-guide";
import {getVenueVisual} from "@/lib/venue-visuals";
import {folio} from "@/lib/guide-format";
import {PageTitle,WalkBand} from "@/components/guide/Guide";
export const metadata:Metadata={title:"Half-day walks",description:"A collection of short, self-guided walks in Kyoto.",alternates:{canonical:"/map"}};
function routeMedia(stops:{slug:string}[]){
  const kinds=new Set(stops.map(s=>getVenueVisual(s.slug)?.kind));
  if(kinds.has(undefined))return "Includes text entries";
  if(!kinds.has("illustration"))return "Photo walk";
  return kinds.has("photo")?"Photos & AI illustrations":"AI illustrations";
}
export default function MapPage(){
  const featured=areas.find(a=>a.slug==="kawaramachi")!;
  return <div className="wrap page">
    <PageTitle title="Half-day walks" label="On foot" ja="半日の散歩" description="Pick a starting neighborhood. Open the stops in order on a map, or save a few and change the route."/>
    <WalkBand area={featured}/>
    <div className="route-index">{areas.map((a,i)=><Link href={"/map/"+a.slug} key={a.slug}>
      <span className="index">{folio(i+1)}</span>
      <div><p className="eyebrow">{a.time} · {a.name}</p><h2>{a.title}</h2></div>
      <div><p className="caption">{a.stops.map(s=>s.name).join(" → ")}
          {a.choice&&(a.choice.kind==="swap"?" or ":" + optional: ")+a.choice.stop.name}
          {a.finish&&" + optional: "+a.finish}</p>
        <span className="byline">{routeMedia(a.stops)}{a.walking&&" · "+a.walking}</span>
      </div>
      <ArrowUpRight size={20}/>
    </Link>)}</div>
  </div>
}

import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowDown} from "lucide-react";
import {areas} from "@/lib/field-guide";
import {places} from "@/data/places";
import {features} from "@/data/features";
import {getVenuePhoto} from "@/lib/venue-photos";
import {titleFit} from "@/lib/guide-format";
import {pageMetadata} from "@/lib/page-metadata";
import {Trail,Photo,SectionTitle,StoryList,BlockPrint} from "@/components/guide/Guide";
import {Entries} from "@/components/guide/Entries";
import {Itinerary} from "@/components/guide/Itinerary";
import {RouteMap} from "@/components/guide/RouteMap";
import {StructuredData} from "@/components/StructuredData";
import {breadcrumbJsonLd,neighborhoodJsonLd} from "@/lib/structured-data";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return areas.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  return a?pageMetadata({title:a.name,description:a.note,shareDescription:a.hook??a.note,path:"/neighborhoods/"+slug,ownImage:true}):{};
}
// Each neighborhood page carries its half-day walk; the old /map pages redirect here.
export default async function Neighborhood({params}:Props){
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  if(!a) notFound();
  const local=a.local.length?a.local:a.stops;
  const linked=features.filter(f=>local.some(s=>f.placeSlugs.includes(s.slug))).slice(0,2);
  const next=areas[(areas.indexOf(a)+1)%areas.length];
  return <article className="wrap page">
    <StructuredData data={breadcrumbJsonLd([{name:"Home",url:"/"},{name:"Neighborhoods",url:"/neighborhoods"},{name:a.name,url:"/neighborhoods/"+slug}])}/>
    <StructuredData data={neighborhoodJsonLd({...a,nameJa:a.ja,heroImage:a.cover?getVenuePhoto(a.cover.slug)?.src:""},places.filter(p=>local.some(s=>s.slug===p.slug)))}/>
    <Trail href="/neighborhoods" label="Neighborhoods">{a.name}</Trail>
    <div className="spread">
      <div><p className="eyebrow seal">{a.time} <span lang="ja">{a.ja}</span></p>
        <h1 className={titleFit(a.name)}>{a.name}</h1><p className="intro">{a.intro}</p>
        <div className="actions"><a href="#walk" className="button">Start the walk <ArrowDown size={15}/></a>
          <a href="#places" className="textlink">See places ↓</a></div>
      </div>
      {a.cover?<Photo stop={a.cover}/>:<div className="picture study"><BlockPrint ja={a.ja} index={areas.indexOf(a)}/></div>}
    </div>
    <section id="walk" className="chapter" aria-labelledby="walk-title">
      <Itinerary title={a.title} time={a.time} note={a.note} stops={a.stops} choice={a.choice} walking={a.walking} finish={a.finish}
        map={<RouteMap stops={a.stops} choice={a.choice} finish={a.finish}/>}/>
    </section>
    <section id="places" className="chapter">
      <SectionTitle label={a.name} title={a.local.length?"Places in the area":"Along this walk"} href={a.local.length?"/places?area="+slug:"/places"} action="Open directory"/>
      <Entries items={local}/>
    </section>
    {!!linked.length&&<section className="chapter"><SectionTitle title="Related stories" href="/features" action="All stories"/><StoryList items={linked}/></section>}
    <Link className="next" href={"/neighborhoods/"+next.slug}><span className="eyebrow">Next neighborhood · {next.time}</span><h2>{next.name} →</h2></Link>
  </article>
}

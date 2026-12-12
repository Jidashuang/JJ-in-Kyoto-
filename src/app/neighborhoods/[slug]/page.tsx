import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowRight} from "lucide-react";
import {areas} from "@/lib/field-guide";
import {places} from "@/data/places";
import {features} from "@/data/features";
import {getVenuePhoto} from "@/lib/venue-photos";
import {Trail,WalkBand,Photo,SectionTitle,StoryList,BlockPrint} from "@/components/guide/Guide";
import {Entries} from "@/components/guide/Entries";
import {StructuredData} from "@/components/StructuredData";
import {breadcrumbJsonLd,neighborhoodJsonLd} from "@/lib/structured-data";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return areas.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  return a?{title:a.name,description:a.note,alternates:{canonical:"/neighborhoods/"+slug}}:{};
}
export default async function Neighborhood({params}:Props){
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  if(!a) notFound();
  const local=a.local.length?a.local:a.stops;
  const linked=features.filter(f=>local.some(s=>f.placeSlugs.includes(s.slug))).slice(0,2);
  return <article className="wrap page">
    <StructuredData data={breadcrumbJsonLd([{name:"Home",url:"/"},{name:"Neighborhoods",url:"/neighborhoods"},{name:a.name,url:"/neighborhoods/"+slug}])}/>
    <StructuredData data={neighborhoodJsonLd({...a,nameJa:a.ja,heroImage:a.cover?getVenuePhoto(a.cover.slug)?.src:""},places.filter(p=>local.some(s=>s.slug===p.slug)))}/>
    <Trail href="/neighborhoods" label="Neighborhoods">{a.name}</Trail>
    <div className="spread">
      <div><p className="eyebrow seal">{a.time} <span lang="ja">{a.ja}</span></p>
        <h1>{a.name}</h1><p className="intro">{a.intro}</p>
        <div className="actions"><Link href={"/map/"+slug} className="button">Walk this area <ArrowRight size={15}/></Link>
          <a href="#places" className="textlink">See places ↓</a></div>
      </div>
      {a.cover?<Photo stop={a.cover}/>:<div className="picture study"><BlockPrint ja={a.ja} index={areas.indexOf(a)}/></div>}
    </div>
    <section id="places" className="chapter">
      <SectionTitle label={a.name} title={a.local.length?"Places in the area":"Along this walk"} href={a.local.length?"/places?area="+slug:"/places"} action="Open directory"/>
      <Entries items={local}/>
    </section>
    <WalkBand area={a}/>
    {!!linked.length&&<section className="chapter"><SectionTitle title="Related stories" href="/features" action="All stories"/><StoryList items={linked}/></section>}
  </article>
}

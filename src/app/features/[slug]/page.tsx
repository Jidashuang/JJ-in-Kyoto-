import type {Metadata} from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import {notFound} from "next/navigation";
import {features} from "@/data/features";
import {places} from "@/data/places";
import {storyStops,walkFor} from "@/lib/field-guide";
import {countLabel} from "@/lib/guide-format";
import {getVenuePhoto} from "@/lib/venue-photos";
import {Trail,Photo,SectionTitle,WalkBand} from "@/components/guide/Guide";
import {Entries} from "@/components/guide/Entries";
import {StructuredData} from "@/components/StructuredData";
import {breadcrumbJsonLd,featureJsonLd} from "@/lib/structured-data";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return features.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params,f=features.find(f=>f.slug===slug);
  return f?pageMetadata({title:f.title,description:f.intro,path:"/features/"+slug,ownImage:true,type:"article"}):{};
}
export default async function Story({params}:Props){
  const {slug}=await params,f=features.find(f=>f.slug===slug);
  if(!f) notFound();
  const {cover,stops}=storyStops(f),walk=stops.map(walkFor).find(Boolean);
  const raw=(f.body||"").trim();
  const paragraphs=raw.includes("\n\n")
    ? raw.split(/\n\n+/).map(p=>p.trim()).filter(Boolean)
    : (()=>{const s=raw.split(/(?<=[.!?])\s+/);return s.flatMap((_,i)=>i%3===0?[s.slice(i,i+3).join(" ")]:[])})();
  const next=features[(features.indexOf(f)+1)%features.length];
  return <article className="wrap page">
    <StructuredData data={breadcrumbJsonLd([{name:"Home",url:"/"},{name:"Stories",url:"/features"},{name:f.title,url:"/features/"+slug}])}/>
    <StructuredData data={featureJsonLd({...f,coverImage:cover?getVenuePhoto(cover.slug)?.src||"":""},places.filter(p=>stops.some(s=>s.slug===p.slug)))}/>
    <Trail href="/features" label="Stories">{f.title}</Trail>
    <div className={cover?"spread":"solo"}>
      <div><p className="eyebrow seal">Field notes / JJ</p><h1>{f.title}</h1>
        <p className="standfirst">{f.intro}</p>
        <a href="#places" className="textlink">{countLabel(stops.length)} in the directory ↓</a>
      </div>{cover&&<Photo stop={cover}/>}
    </div>
    <div className="essay">{paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div>
    <section id="places" className="chapter"><SectionTitle label="From this story" title="Places to save" href="/places" action="All places"/><Entries items={stops}/></section>
    {walk&&<WalkBand area={walk}/>}
    <Link className="next" href={"/features/"+next.slug}><span className="eyebrow">Next story</span><h2>{next.title} →</h2></Link>
  </article>
}

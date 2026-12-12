import Link from "next/link";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {areas} from "@/lib/field-guide";
import {Trail} from "@/components/guide/Guide";
import Itinerary from "./Itinerary";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return areas.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  return a?{title:a.title+" | "+a.name,description:a.note,alternates:{canonical:"/map/"+slug}}:{};
}
export default async function Walk({params}:Props){
  const {slug}=await params, a=areas.find(a=>a.slug===slug);
  if(!a) notFound();
  const next=areas[(areas.indexOf(a)+1)%areas.length];
  return <div className="wrap page">
    <Trail href="/map" label="Half-day walks"><Link href={"/neighborhoods/"+slug}>{a.name}</Link></Trail>
    <Itinerary slug={slug} name={a.name} time={a.time} title={a.title} note={a.note}
      stops={a.stops} choice={a.choice} walking={a.walking} finish={a.finish}/>
    <Link className="next" href={"/map/"+next.slug}><span className="eyebrow">Next walk · {next.name}</span><h2>{next.title} →</h2></Link>
  </div>
}

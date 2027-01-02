import Image from "next/image";
import { pageMetadata } from "@/lib/page-metadata";
import { VenuePhotoCredit } from "@/components/media/VenuePhoto";
import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowUpRight,MapPin} from "lucide-react";
import {places} from "@/data/places";
import {features} from "@/data/features";
import {areas,directory,photoFirst,stopFor,walkFor} from "@/lib/field-guide";
import {isReference,kind,locationLink,titleFit} from "@/lib/guide-format";
import {getVenueVisual} from "@/lib/venue-visuals";
import {getVenuePhoto,getExtraVenuePhotos} from "@/lib/venue-photos";
import {Trail,Photo,SectionTitle,WalkBand} from "@/components/guide/Guide";
import {Entries,JapaneseName} from "@/components/guide/Entries";
import {Save} from "@/components/guide/Planner";
import {StructuredData} from "@/components/StructuredData";
import {siteIndexable} from "@/lib/site";
import {breadcrumbJsonLd,placeJsonLd} from "@/lib/structured-data";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return places.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params,p=places.find(p=>p.slug===slug);
  const stop=p&&stopFor(p);
  return p&&stop?{...pageMetadata({title:stop.name,description:p.excerpt,shareDescription:stop.caption,path:"/places/"+slug,ownImage:true}),robots:siteIndexable?{index:p.displayTier!=="hidden"}:{index:false,follow:false}}:{};
}
export default async function Venue({params}:Props){
  const {slug}=await params,p=places.find(p=>p.slug===slug);
  if(!p) notFound();
  const stop=stopFor(p),photo=getVenuePhoto(slug),visual=getVenueVisual(slug),archive=p.displayTier==="hidden";
  const area=areas.find(a=>a.slug===stop.area),walk=isReference(stop)?undefined:walkFor(stop);
  const extras=getExtraVenuePhotos(slug);
  const stories=features.filter(f=>f.placeSlugs.includes(slug));
  const same=photoFirst(directory.filter(d=>d.slug!==slug&&!isReference(d)&&d.category.some(c=>stop.category.includes(c))&&getVenueVisual(d.slug))).slice(0,3);
  const details=[["Price",p.price||p.priceBand],["Reservations",p.reservation],["When to go",p.visitTime],["Allow",p.stayLength]].filter(([,value])=>value);
  const essentials=[["Hours / closures",p.hours],["Address",p.address]].filter(([,value])=>value);
  const body=[p.body,p.sensory,p.curatorNote].filter(note=>note&&note!==stop.caption&&!note.startsWith("This entry collects"));
  return <article className="wrap page">
    <StructuredData data={breadcrumbJsonLd([{name:"Home",url:"/"},{name:"Places",url:"/places"},{name:stop.name,url:"/places/"+slug}])}/>
    {!isReference(stop)&&<StructuredData data={placeJsonLd({...p,titleEn:stop.name,heroImage:photo?.src||""})}/>}
    <Trail href="/places" label="Places">{area?<Link href={"/neighborhoods/"+area.slug}>{area.name}</Link>:stop.areaName}</Trail>
    <header className={"spread place-head"+(visual?"":" no-photo")}>
      <div className="place-title">
        <p className="eyebrow seal">{archive?"Archive entry":isReference(stop)?"Reference only":kind(stop)} · {stop.areaName}</p>
        <h1 className={titleFit(stop.name)}>{stop.name}</h1><JapaneseName s={stop}/>
        {p.warning&&<p className="venue-warning">{p.warning}</p>}
        <p className="standfirst">{stop.caption}</p>
      </div>
      {visual?<div className="place-photo"><Photo stop={stop} link={false}/></div>:<div className="desk place-photo">
        {!isReference(stop)&&<p className="byline">Text entry · For current photos, see the <a target="_blank" rel="noreferrer" href={locationLink(stop)}>map listing ↗</a>.</p>}</div>}
      <div className="place-visit">
        {(essentials.length>0||p.website||!isReference(stop))&&<div className="visit-essential">
          <Visit/>
        </div>}
        {!isReference(stop)&&<div className="actions">
          <a className="button" href={locationLink(stop)} target="_blank" rel="noreferrer"><MapPin size={16}/>Google Maps<ArrowUpRight size={15}/></a>
          {!archive&&<Save slug={slug} name={stop.name} full/>}
        </div>}
      </div>
    </header>
    {extras.length>0&&<section className="chapter">
      <SectionTitle label="Photo notes" title="Another view" />
      <div className="extra-venue-images">{extras.map(item=><figure key={item.src}>
        <a href={item.src} target="_blank" rel="noreferrer" aria-label={"Open full photo: "+item.alt}>
          <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 760px) 90vw, 600px" />
        </a>
        <figcaption><VenuePhotoCredit slug={slug} record={item} className="byline"/></figcaption>
      </figure>)}</div>
    </section>}
    {details.length>0&&<section className="practical" aria-label="Visit details">
      <dl>{details.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </section>}
    {(body.length>0||p.tip||stories.length>0)&&<section className="note-sheet">
      <div><p className="eyebrow">Field notes</p>{body.map((t,i)=><p key={i}>{t}</p>)}</div>
      <aside>
        {p.tip&&<><p className="eyebrow">Before you go</p><p>{p.tip}</p></>}
        {area&&<Link className="textlink" href={"/neighborhoods/"+area.slug}>Explore {area.name}<ArrowUpRight size={15}/></Link>}
        {stories.map(story=><Link key={story.slug} className="textlink" href={"/features/"+story.slug}>Read: {story.title}<ArrowUpRight size={15}/></Link>)}
      </aside>
    </section>}
    {walk?<WalkBand area={walk}/>:<Link className="next" href="/neighborhoods"><span className="eyebrow">Keep exploring</span><h2>Choose a neighborhood walk →</h2></Link>}
    {same.length>0&&<section className="chapter"><SectionTitle label="From the directory" title="More like this" href={"/places?category="+encodeURIComponent(stop.category[0])} action="Search the directory"/><Entries items={same}/></section>}
  </article>;

  function Visit(){
    if(!p) return null;
    return <div className="practical">
            {essentials.length>0&&<dl>{essentials.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>}
      <p>{p.website&&<a href={p.website} target="_blank" rel="noreferrer">Visit website ↗</a>}{!isReference(stop)&&" Confirm current hours before visiting."}</p>
    </div>
  }
}

import Link from "next/link";
import {ArrowRight, ArrowUpRight} from "lucide-react";
import {IllustrationLabel, VenueVisual, VenueVisualCredit} from "@/components/media/VenueVisual";
import {getVenueVisual} from "@/lib/venue-visuals";
import {getVenuePhoto} from "@/lib/venue-photos";
import {countLabel,folio,type Stop} from "@/lib/guide-format";
import {lookup,stopFor,type Area} from "@/lib/field-guide";
import {places} from "@/data/places";
import type {Feature} from "@/types/feature";

export function PageTitle({label,title,description,ja}:{label:string;title:string;description:string;ja?:string}){
  return <header className="page-title">
    <div><p className="eyebrow seal">{label}</p><h1>{title}</h1></div>
    <div>{ja&&<p className="jp" lang="ja">{ja}</p>}<p className="intro">{description}</p></div>
  </header>
}
export function Trail({href,label,children}:{href:string;label:string;children?:React.ReactNode}){
  return <nav className="trail" aria-label="Breadcrumb">
    <Link href="/">Kyoto</Link><span>/</span><Link href={href}>{label}</Link>{children&&<><span>/</span>{children}</>}
  </nav>
}
export function SectionTitle({label,title,href,action}:{label?:string;title:string;href?:string;action?:string}){
  return <header className="section-title"><div>{label&&<p className="eyebrow">{label}</p>}<h2>{title}</h2></div>
    {href&&<Link className="textlink" href={href}>{action}<ArrowRight size={16}/></Link>}
  </header>
}
export function Photo({stop,link=true}:{stop:Stop;link?:boolean}){
  const photo=getVenuePhoto(stop.slug);
  const image=<div className={"picture study"+(link?"":" complete-frame")}><VenueVisual slug={stop.slug} photoLabel={link} priority fit={link?"cover":"contain"} sizes="(max-width: 780px) 94vw, 46vw" /></div>;
  return <figure>
    {link?<Link href={"/places/"+stop.slug} className="caption-link">{image}<span>{stop.name} <ArrowUpRight size={14}/></span></Link>:image}
    <figcaption><VenueVisualCredit slug={stop.slug} className="byline"/>{!link&&photo&&<a className="textlink full-photo" href={photo.src} target="_blank" rel="noreferrer">View full photograph ↗</a>}</figcaption>
  </figure>
}

// An abstract street and river woodcut for an area or an essay, never for a store.
export function BlockPrint({index,ja}:{index:number;ja:string}){
  return <div className={"print ink-"+(index%4)} aria-hidden="true">
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" fill="none">
      <g transform={"translate("+(index%3)*18+" 0)"}>
        <circle cx={index%2?95:271} cy="87" r="50" fill="currentColor" opacity=".75"/>
        {Array.from({length:24},(_,i)=><path key={i} stroke="currentColor" opacity=".68" strokeWidth="1.1"
          d={"M-50 "+(214+i*6)+" Q"+(73+index%6*15)+" "+(6+i*6)+" 194 "+(117+i*6)+" T465 "+(95+i*6)}/>)}
        {Array.from({length:16},(_,i)=><path key={i} stroke="currentColor" opacity=".6"
          d={"M-60 "+(135+i*6)+" Q86 "+(110+i*6)+" 174 "+(166+i*6)+" T445 "+(160+i*6)}/>)}
      </g>
    </svg><span lang="ja">{ja}</span>
  </div>
}
export function Districts({items}:{items:Area[]}){
  return <div className="gallery district-grid">{items.map((a,i)=>
    <Link key={a.slug} href={"/neighborhoods/"+a.slug} className="district">
      <div className="picture">
        {a.cover?<VenueVisual slug={a.cover.slug}/>:<BlockPrint index={i} ja={a.ja}/>}
        {a.cover&&<span className="tag" lang="ja">{a.ja}</span>}
        {a.cover?.slug==="izuju"&&<span className="historical">Archive · 2008</span>}
      </div>
      <div className="district-copy"><div><p className="eyebrow">{a.time} · {countLabel(a.stops.length,"stop")}{a.choice?.kind==="extend"?" + 1 optional":a.choice?" · Choose a finish":""}</p>
      <h3>{a.name}</h3><p>{a.title}</p></div><ArrowUpRight size={20}/></div>
    </Link>
  )}</div>
}
export function WalkBand({area}:{area:Area}){
  return <section className="walk-band">
    <div><p className="eyebrow">Half-day walk · {area.name}</p><h2>{area.title}</h2>
      <p>{area.note}</p>
      <Link href={"/map/"+area.slug} className="button light">See the walk <ArrowRight size={17}/></Link>
    </div>
    <ol>{area.stops.map((s,i)=><li key={s.slug}>
      <Link href={"/places/"+s.slug}><span className="index">{folio(i+1)}</span>{s.name}<ArrowUpRight size={16}/></Link>
    </li>)}
      {area.choice&&<li><Link href={"/places/"+area.choice.stop.slug}><span className="index">{area.choice.kind==="swap"?"OR":"+ 1"}</span>{area.choice.stop.name}<ArrowUpRight size={16}/></Link></li>}
    </ol>
  </section>
}
export function storyStops(story:Feature){
  const stops=lookup(story.placeSlugs);
  // Pick by subject, not just the first image: the Kobo market photo shows
  // an oden stall, whereas this essay discusses the potter’s workroom.
  if(story.slug==="slow-hands"){
    const room=places.find(p=>p.slug==="kawai-kanjiro-memorial-museum"&&getVenuePhoto(p.slug));
    return {stops,cover:room?{...stopFor(room),name:"Kawai Kanjiro’s workroom · 2009"}:undefined};
  }
  return {stops,cover:stops.find(s=>getVenuePhoto(s.slug))??stops.find(s=>getVenueVisual(s.slug))}
}
const printLabels:Record<string,string>={
  "the-basement-hours":"喫茶", "along-the-river":"川辺", "slow-hands":"工芸",
  "reading-rooms":"本棚", "counters-unchanged":"食堂", "low-lanterns":"夜道", "steam-and-soap":"銭湯"
};
export function StoryList({items}:{items:Feature[]}){
  return <div className="story-list">{items.map((story,i)=>{
    const {stops,cover}=storyStops(story);
    return <Link className="story" href={"/features/"+story.slug} key={story.slug}>
      <span className="index">{folio(i+1)}</span>
      <div className="picture">{cover?<VenueVisual slug={cover.slug} compact sizes="220px"/>:<BlockPrint index={i} ja={printLabels[story.slug]??"京都"}/>}</div>
      <div><p className="eyebrow">{countLabel(stops.length)}</p><h3>{story.title}</h3><p className="caption">{story.intro}</p>{cover&&<IllustrationLabel slug={cover.slug}/>}</div>
      <ArrowUpRight size={23}/>
    </Link>
  })}</div>
}

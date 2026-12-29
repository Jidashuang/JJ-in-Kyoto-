import Link from "next/link";
import {ArrowRight, ArrowUpRight} from "lucide-react";
import {VenueVisual, VenueVisualCredit} from "@/components/media/VenueVisual";
import {getVenuePhoto} from "@/lib/venue-photos";
import {countLabel,folio,isReference,type Stop} from "@/lib/guide-format";
import {printLabels,storyStops,type Area} from "@/lib/field-guide";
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
    <figcaption><VenueVisualCredit slug={stop.slug} className="byline" full={isReference(stop)}/>{!link&&photo&&<a className="textlink full-photo" href={photo.src} target="_blank" rel="noreferrer">View full photograph ↗</a>}</figcaption>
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
        {/* The first row starts loading at once; photos show a blurred preview meanwhile. */}
        {a.cover?<VenueVisual slug={a.cover.slug} eager={i<3} sizes="(max-width: 650px) 94vw, (max-width: 950px) 44vw, 30vw"/>:<BlockPrint index={i} ja={a.ja}/>}
        {a.cover&&<span className="tag" lang="ja">{a.ja}</span>}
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
      <Link href={"/neighborhoods/"+area.slug+"#walk"} className="button light">See the walk <ArrowRight size={17}/></Link>
    </div>
    <ol>{area.stops.map((s,i)=><li key={s.slug}>
      <Link href={"/places/"+s.slug}><span className="index">{folio(i+1)}</span>{s.name}<ArrowUpRight size={16}/></Link>
    </li>)}
      {area.choice&&<li><Link href={"/places/"+area.choice.stop.slug}><span className="index">{area.choice.kind==="swap"?"OR":"+ 1"}</span>{area.choice.stop.name}<ArrowUpRight size={16}/></Link></li>}
    </ol>
  </section>
}
/** `covers` overrides a story's usual cover by slug; undefined there means the woodcut. */
export function StoryList({items,covers}:{items:Feature[];covers?:Record<string,Stop|undefined>}){
  return <div className="story-list">{items.map((story,i)=>{
    const {stops,cover:own}=storyStops(story);
    const cover=covers&&story.slug in covers?covers[story.slug]:own;
    return <Link className="story" href={"/features/"+story.slug} key={story.slug}>
      <span className="index">{folio(i+1)}</span>
      <div className="picture">{cover?<VenueVisual slug={cover.slug} compact sizes="220px"/>:<BlockPrint index={i} ja={printLabels[story.slug]??"京都"}/>}</div>
      <div><p className="eyebrow">{countLabel(stops.length)}</p><h3>{story.title}</h3><p className="caption">{story.intro}</p></div>
      <ArrowUpRight size={23}/>
    </Link>
  })}</div>
}

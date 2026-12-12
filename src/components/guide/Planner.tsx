"use client";
import {useMemo, useSyncExternalStore} from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Bookmark, Check, Minus, Plus } from "lucide-react";
import { countLabel, folio, isReference, locationLink, mergeWalk, walkingLink, type Stop } from "@/lib/guide-format";
import { getVenueVisual } from "@/lib/venue-visuals";
import { IllustrationLabel, VenueVisual } from "@/components/media/VenueVisual";

const key = "kyoto-by-jj.walk.v1";
let memory: string | null = null;
function read(){
  if(memory!==null) return memory;
  try {return window.localStorage.getItem(key) ?? "[]"} catch {return "[]"}
}
function subscribe(callback:()=>void){
  window.addEventListener(key,callback);
  window.addEventListener("storage",callback);
  return ()=>{window.removeEventListener(key,callback);window.removeEventListener("storage",callback)};
}
function write(slugs:string[]) {
  const next=JSON.stringify([...new Set(slugs)]);
  try { window.localStorage.setItem(key,next); memory=null } catch { memory=next }
  window.dispatchEvent(new Event(key));
}
export function useWalk(){
  const state=useSyncExternalStore(subscribe,read,()=>"[]");
  return useMemo<string[]>(()=>{
    try{const parsed=JSON.parse(state);return Array.isArray(parsed)? [...new Set(parsed.filter(x=>typeof x==="string"))] : []}
    catch{return []}
  },[state]);
}
export function WalkLink({active}:{active:boolean}){
  const n=useWalk().length;
  return <Link href="/plan" className="walk-link" aria-current={active?"page":undefined}>
    <Bookmark size={16} fill={n?"currentColor":"none"}/>My walk <span aria-live="polite">{n}</span>
  </Link>
}
export function Save({slug,name,full=false}:{slug:string;name:string;full?:boolean}){
  const list=useWalk(), saved=list.includes(slug);
  return <button type="button" className={full?"button secondary save-long":"save"} aria-pressed={saved}
    aria-label={saved?"Remove "+name+" from my walk":"Save "+name+" to my walk"}
    title={saved?"Remove from my walk":"Save to my walk"}
    onClick={()=>write(saved?list.filter(item=>item!==slug):[...list,slug])}>
    <Bookmark size={17} fill={saved?"currentColor":"none"}/>{full&&(saved?"Saved to my walk":"Save to my walk")}
  </button>
}
export function AddWalk({slugs,alternative}:{slugs:string[];alternative?:Pick<Stop,"name"|"slug">}){
  const list=useWalk();
  const replaced=alternative&&list.includes(alternative.slug)?alternative:undefined;
  const scope=replaced?[...slugs,replaced.slug]:slugs;
  const start=list.indexOf(slugs[0]);
  const done=!replaced&&start>=0&&slugs.every((id,i)=>list[start+i]===id);
  if(done)return <Link className="button secondary" href="/plan"><Check size={17}/>View saved stops</Link>;
  const updating=list.some(id=>scope.includes(id));
  return <>
    <button className="button secondary" onClick={()=>write(mergeWalk(list,slugs,scope))}>
      <Plus size={17}/>{replaced?"Replace "+replaced.name:updating?"Update saved walk":"Save "+countLabel(slugs.length,"stop")}
    </button>
    {replaced&&<span className="byline">Updating this walk removes {replaced.name} from My walk.</span>}
  </>;
}
export function Planner({directory}:{directory:Stop[]}){
  const list=useWalk();
  const stops=list.flatMap(slug=>directory.filter(s=>s.slug===slug));
  if(!stops.length) return <div className="empty">
    <Bookmark size={27}/><h2>Where would you like to start?</h2>
    <p>Tap the bookmark on any place, or save a whole walk and make it your own.</p>
    <div className="actions"><Link className="button" href="/places">Find a place</Link><Link className="textlink" href="/map">Browse half-day walks →</Link></div>
  </div>;
  const ordered=stops.map(item=>item.slug);
  function move(i:number,by:number){
    const next=[...ordered];
    [next[i],next[i+by]]=[next[i+by],next[i]];
    write(next);
  }
  // Google Maps accepts three waypoints on mobile browsers. Split long walks
  // into connected legs so no saved place is silently omitted.
  const destinations=stops.filter(s=>!isReference(s));
  const legs=destinations.length?Array.from({length:Math.max(1,Math.ceil((destinations.length-1)/4))},(_,i)=>destinations.slice(i*4,i*4+5)):[];
  return <div className="planner">
    <ol>{stops.map((s,i)=><li className="plan-row" key={s.slug}>
      <span className="index">{folio(i+1)}</span>
      <Link className="plan-name" href={"/places/"+s.slug}>
        {getVenueVisual(s.slug)&&<span className="picture thumb"><VenueVisual slug={s.slug} compact sizes="90px"/></span>}
        <div><p className="eyebrow">{s.areaName}</p><h2>{s.name}</h2>{s.warning&&<p className="venue-warning">{s.warning}</p>}<IllustrationLabel slug={s.slug}/></div>
      </Link>
      <div className="edit">
        <button disabled={!i} onClick={()=>move(i,-1)} aria-label={"Move "+s.name+" up"}><ArrowUp size={16}/></button>
        <button disabled={i===stops.length-1} onClick={()=>move(i,1)} aria-label={"Move "+s.name+" down"}><ArrowDown size={16}/></button>
        <button onClick={()=>write(ordered.filter(id=>id!==s.slug))} aria-label={"Remove "+s.name}><Minus size={16}/></button>
      </div>
    </li>)}</ol>
    <aside className="ink-block">
      <p className="eyebrow" aria-live="polite">{countLabel(stops.length,"stop")}</p>
      <h2>Ready to go?</h2><p>Stops follow your order. Check the distance and opening hours before setting out.</p>
      {destinations.length!==stops.length&&<p>Reference-only entries are excluded from directions.</p>}
      {legs.map((leg,i)=><a key={i} className="button light" href={leg.length===1?locationLink(leg[0]):walkingLink(leg)} target="_blank" rel="noreferrer">
        {legs.length>1?"Stops "+(i*4+1)+"–"+(i*4+leg.length):"Open in Google Maps"}<ArrowUpRight size={16}/></a>)}
      <Link href="/places" className="textlink">Add another place <Plus size={15}/></Link>
    </aside>
  </div>
}

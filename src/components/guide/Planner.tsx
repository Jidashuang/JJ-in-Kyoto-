"use client";
import {useEffect, useMemo, useState, useSyncExternalStore} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Bookmark, Check, Link2, Minus, Plus, X } from "lucide-react";
import { countLabel, folio, isReference, locationLink, mergeWalk, walkingLink, type Stop } from "@/lib/guide-format";
import { getVenueVisual } from "@/lib/venue-visuals";
import { VenueVisual } from "@/components/media/VenueVisual";

const PlanRouteMap = dynamic(() => import("./RouteMap").then(m => m.RouteMap), { ssr: false });

const key = "kyoto-by-jj.walk.v1";
const urlEvent = "kyoto-by-jj.plan-url";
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
function subscribeUrl(callback:()=>void){
  window.addEventListener("popstate",callback);
  window.addEventListener(urlEvent,callback);
  return ()=>{window.removeEventListener("popstate",callback);window.removeEventListener(urlEvent,callback)};
}
function clearSharedUrl(){
  const url=new URL(window.location.href);
  if(!url.searchParams.has("stops")) return;
  url.searchParams.delete("stops");
  window.history.replaceState(null,"",url.pathname+(url.searchParams.size?"?"+url.searchParams.toString():""));
  window.dispatchEvent(new Event(urlEvent));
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
  const [copied,setCopied]=useState(false);
  const rawShared=useSyncExternalStore(subscribeUrl,()=>new URLSearchParams(window.location.search).get("stops")??"",()=>"");
  const validPublic=useMemo(()=>new Set(directory.filter(s=>!isReference(s)).map(s=>s.slug)),[directory]);
  const shared=useMemo(()=>rawShared?[...new Set(rawShared.split(",").map(s=>s.trim()).filter(s=>validPublic.has(s)))]:[],[rawShared,validPublic]);
  const sameAsSaved=shared.length>0&&shared.length===list.length&&shared.every((id,i)=>list[i]===id);
  const viewingShared=shared.length>0&&list.length>0&&!sameAsSaved;

  useEffect(()=>{
    if(!rawShared) return;
    if(!shared.length){clearSharedUrl();return;}
    if(!list.length){write(shared);clearSharedUrl();return;}
    if(sameAsSaved) clearSharedUrl();
  },[rawShared,shared,list.length,sameAsSaved]);

  const activeSlugs=viewingShared||(!list.length&&shared.length)?shared:list;
  const stops=activeSlugs.flatMap(slug=>directory.filter(s=>s.slug===slug));
  if(!stops.length) return <div className="empty">
    <Bookmark size={27}/><h2>Where would you like to start?</h2>
    <p>Tap the bookmark on any place, or save a whole walk and make it your own.</p>
    <div className="actions"><Link className="button" href="/places">Find a place</Link><Link className="textlink" href="/neighborhoods">Browse neighborhood walks →</Link></div>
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
  async function copyWalkLink(){
    if(!destinations.length) return;
    const shareUrl=window.location.origin+"/plan?stops="+destinations.map(s=>s.slug).join(",");
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input=document.createElement("textarea");
      input.value=shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(()=>setCopied(false),2400);
  }
  return <>
    {viewingShared&&<section className="shared-walk-bar" aria-label="Shared walk preview">
      <div>
        <p className="eyebrow">Shared walk · {countLabel(shared.length,"stop")}</p>
        <p>You already have {countLabel(list.length,"saved stop")} in this browser. Replace your walk or merge these stops in?</p>
      </div>
      <div className="actions">
        <button type="button" className="button" onClick={()=>{write(shared);clearSharedUrl()}}>Replace my walk</button>
        <button type="button" className="button secondary" onClick={()=>{write([...list,...shared]);clearSharedUrl()}}>Add to mine</button>
        <button type="button" className="textlink" onClick={clearSharedUrl}>Keep mine</button>
      </div>
    </section>}
    <div className="planner">
      <div className="plan-main">
        {destinations.length>0&&<PlanRouteMap stops={destinations}/>}
        <ol>{stops.map((s,i)=><li className="plan-row" key={s.slug}>
          <span className="index">{folio(i+1)}</span>
          <Link className="plan-name" href={"/places/"+s.slug}>
            {getVenueVisual(s.slug)&&<span className="picture thumb"><VenueVisual slug={s.slug} compact sizes="90px"/></span>}
            <div><p className="eyebrow">{s.areaName}</p><h2>{s.name}</h2>{s.warning&&<p className="venue-warning">{s.warning}</p>}</div>
          </Link>
          {!viewingShared&&<div className="edit">
            <button disabled={!i} onClick={()=>move(i,-1)} aria-label={"Move "+s.name+" up"}><ArrowUp size={16}/></button>
            <button disabled={i===stops.length-1} onClick={()=>move(i,1)} aria-label={"Move "+s.name+" down"}><ArrowDown size={16}/></button>
            <button onClick={()=>write(ordered.filter(id=>id!==s.slug))} aria-label={"Remove "+s.name}><Minus size={16}/></button>
          </div>}
        </li>)}</ol>
      </div>
      <aside className="ink-block">
        <p className="eyebrow" aria-live="polite">{viewingShared?"Shared preview · ":""}{countLabel(stops.length,"stop")}</p>
        <h2>Ready to go?</h2><p>Stops follow your order. Check the distance and opening hours before setting out.</p>
        {destinations.length!==stops.length&&<p>Reference-only entries are excluded from directions and shared links.</p>}
        {legs.map((leg,i)=><a key={i} className="button light" href={leg.length===1?locationLink(leg[0]):walkingLink(leg)} target="_blank" rel="noreferrer">
          {legs.length>1?"Stops "+(i*4+1)+"–"+(i*4+leg.length):"Open in Google Maps"}<ArrowUpRight size={16}/></a>)}
        {destinations.length>0&&<button type="button" className="button secondary plan-share" onClick={copyWalkLink}>
          {copied?<><Check size={16}/>Walk link copied</>:<><Link2 size={16}/>Copy walk link</>}
        </button>}
        <div className="plan-links">
          <Link href="/places" className="textlink">Add another place <Plus size={15}/></Link>
          {!viewingShared&&<button type="button" className="textlink" onClick={()=>write([])}>Clear walk <X size={14}/></button>}
        </div>
      </aside>
    </div>
  </>
}

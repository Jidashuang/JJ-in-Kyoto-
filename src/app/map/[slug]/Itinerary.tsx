"use client";

import Link from "next/link";
import {useSyncExternalStore} from "react";
import {ArrowRight,ArrowUpRight} from "lucide-react";
import {countLabel,folio,kind,walkingLink,locationLink,routeStops,type Stop,type RouteChoice} from "@/lib/guide-format";
import {getVenueVisual} from "@/lib/venue-visuals";
import {VenueVisual} from "@/components/media/VenueVisual";
import {Save,AddWalk} from "@/components/guide/Planner";
import "./itinerary.css";

const eventName="kyoto-guide:route";
function subscribe(refresh:()=>void){
  window.addEventListener("popstate",refresh);
  window.addEventListener(eventName,refresh);
  return ()=>{window.removeEventListener("popstate",refresh);window.removeEventListener(eventName,refresh)};
}
function choose(slug?:string){
  const url=new URL(window.location.href);
  if(slug)url.searchParams.set("via",slug);
  else url.searchParams.delete("via");
  window.history.replaceState(null,"",url);
  window.dispatchEvent(new Event(eventName));
}

type Props={
  slug:string; name:string; title:string; time:string; note:string; stops:Stop[];
  choice?:RouteChoice; walking?:string; finish?:string;
};
export default function Itinerary({slug,name,title,time,note,stops,choice,walking,finish}:Props){
  const via=useSyncExternalStore(subscribe,()=>new URLSearchParams(location.search).get("via"),()=>null);
  const selected=!!choice&&via===choice.stop.slug;
  const sequence=routeStops(stops,choice,selected);
  const end=stops[stops.length-1];
  const other=selected?(choice?.kind==="swap"?end:undefined):choice?.stop;
  return <div className="itinerary">
    <header>
      <p className="eyebrow seal" aria-live="polite">{name} · {time} · {countLabel(sequence.length,"stop")}</p>
      <h1>{title}</h1><p className="intro">{note}</p>
      {choice&&<fieldset className="route-choice">
        <legend>{choice.kind==="swap"?"Choose one last stop":"Optional extension"}</legend>
        {choice.kind==="swap"?[end,choice.stop].map((item,i)=>
          <label key={item.slug}><input type="radio" name="finish" checked={selected===(i===1)}
            onChange={()=>choose(i?item.slug:undefined)}/>{item.name}</label>
        ):<label><input type="checkbox" checked={selected}
          onChange={()=>choose(selected?undefined:choice.stop.slug)}/>Continue to {choice.stop.name}</label>}
      </fieldset>}
      <p className="route-summary" aria-live="polite">{sequence.map(s=>s.name).join(" → ")}</p>
      {walking&&<p className="byline">{walking} Visits and queues not included.</p>}
      <div className="actions">
        <a className="button" href={walkingLink(sequence)} target="_blank" rel="noreferrer">{sequence.length===1?"Open stop":"Walking directions"}<ArrowUpRight size={16}/></a>
        <AddWalk slugs={sequence.map(s=>s.slug)} alternative={other}/>
      </div>
      <p className="byline">Check opening days and walking distances before you go.</p>
      <Link href={"/neighborhoods/"+slug} className="textlink">Explore {name}<ArrowRight size={15}/></Link>
    </header>
    <ol className="timeline">{sequence.map((s,i)=><li key={s.slug}>
      <span className="index">{folio(i+1)}</span>
      <Link href={"/places/"+s.slug}>
        {getVenueVisual(s.slug)&&<div className="picture"><VenueVisual slug={s.slug} photoLabel/></div>}
        <p className="eyebrow">{kind(s)}{!getVenueVisual(s.slug)&&" · Text entry"}</p>
        <h2>{s.name} <ArrowUpRight size={19}/></h2><p className="caption">{s.caption}</p>
      </Link>
      {s.hours&&<p className="hours">{s.hours}</p>}
      <div className="stop-actions"><a href={locationLink(s)} target="_blank" rel="noreferrer">Map & photos ↗</a><Save slug={s.slug} name={s.name}/></div>
    </li>)}</ol>
    {finish&&<aside className="public-finish">
      <p className="eyebrow">Optional detour · not saved with this stop</p>
      <a className="textlink" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(finish+" Kyoto")} target="_blank" rel="noreferrer">{finish} ↗</a>
    </aside>}
  </div>
}

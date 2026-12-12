"use client";
import {useSearchParams} from "next/navigation";
import {useMemo, useState, useEffect} from "react";
import {Search, SlidersHorizontal, X} from "lucide-react";
import {PLACE_INTENT_GROUPS} from "@/data/place-taxonomy";
import {getVenueVisual} from "@/lib/venue-visuals";
import {countLabel,type Stop} from "@/lib/guide-format";
import {placeMatcher} from "@/lib/place-search";
import {Entries} from "@/components/guide/Entries";

export default function PlacesClientPage({places}:{places:Stop[]}){
  const params=useSearchParams();
  const q=params.get("q")?.slice(0,160)??"";
  const [input,setInput]=useState(q);
  const [initial,setInitial]=useState(q);
  if(initial!==q){setInitial(q);setInput(q)}
  const category=params.get("category")||"",area=params.get("area")||"",tag=params.get("tag")||"";
  const intent=PLACE_INTENT_GROUPS.find(i=>i.id===params.get("intent"));
  const photoOnly=params.get("photos")==="1", list=params.get("view")==="list";
  const artOnly=!photoOnly&&params.get("illustrations")==="1";
  const active=!!(input||category||area||tag||intent||photoOnly||artOnly);
  const [extra,setExtra]=useState(!!(category||area||tag));

  useEffect(()=>{
    if(window.location.hash==="#find") document.getElementById("find")?.focus();
  },[]);
  function update(patch:Record<string,string>,reset=false){
    const query=new URLSearchParams(reset?"":window.location.search);
    for(const [key,value] of Object.entries(patch)) {if(value)query.set(key,value);else query.delete(key)}
    window.history.replaceState(null,"","/places"+(query.size?"?"+query.toString():""));
  }
  function clear(){setInput("");update({view:list?"list":""},true)}
  const options=useMemo(()=>({
    category:[...new Set(places.flatMap(s=>s.category))].sort().map(i=>[i,i]),
    area:[...new Map(places.map(s=>[s.area,s.areaName]))].sort((a,b)=>a[1].localeCompare(b[1])),
    tag:[...new Set(places.flatMap(s=>s.tags))].sort().map(i=>[i,i]),
  }),[places]);
  const matches=placeMatcher(input);
  const results=places.filter(s=>
    (!category||s.category.some(c=>c===category))&&(!area||s.area===area)&&(!tag||s.tags.some(t=>t===tag))&&
    (!photoOnly||getVenueVisual(s.slug)?.kind==="photo")&&
    (!artOnly||getVenueVisual(s.slug)?.kind==="illustration")&&
    (!intent||(intent.topPick&&s.topPick)||intent.categories?.some(c=>s.category.includes(c))||intent.tags?.some(t=>s.tags.includes(t)))&&
    matches(s)
  );
  return <>
    <section className="filters" aria-label="Place filters">
      <div className="search-row">
        <label><Search size={21}/><input id="find" type="search" value={input} aria-label="Search places" maxLength={160} placeholder="Try カフェ, Gion, 一保堂 …"
          onChange={e=>{setInput(e.target.value);update({q:e.target.value})}}/></label>
        <button className="button secondary" aria-expanded={extra} onClick={()=>setExtra(!extra)}><SlidersHorizontal size={16}/>Filters{(category||area||tag)?" · "+[category,area,tag].filter(Boolean).length:""}</button>
      </div>
      <div className="chips">
        <button aria-pressed={!active} onClick={clear}>All places</button>
        {PLACE_INTENT_GROUPS.map(i=><button key={i.id} aria-pressed={i===intent}
          onClick={()=>update({intent:i===intent?"":i.id})}>{i.label}</button>)}
      </div>
      {extra&&<div className="selects">
        {(["area","category","tag"] as const).map(k=><label key={k}><span className="eyebrow">{k==="area"?"Neighborhood":k}</span>
          <select value={params.get(k)||""} onChange={e=>update({[k]:e.target.value})}>
            <option value="">All</option>{options[k].map(([id,name])=><option key={id} value={id}>{name}</option>)}
          </select>
        </label>)}
      </div>}
    </section>
    <div className="result-bar">
      <strong aria-live="polite">{countLabel(results.length)}</strong>
      {active&&<button onClick={clear}><X size={14}/>Reset</button>}
      <div className="media-options" role="group" aria-label="Image type">
        <label><input type="checkbox" checked={photoOnly} onChange={()=>update({photos:photoOnly?"":"1",illustrations:""})}/>With photos</label>
        <label><input type="checkbox" checked={artOnly} onChange={()=>update({illustrations:artOnly?"":"1",photos:""})}/>AI illustrations</label>
      </div>
      <button aria-pressed={list} onClick={()=>update({view:list?"":"list"})}>{list?"Show gallery":"List view"}</button>
    </div>
    {results.length?<Entries items={results} compact={list}/>:<div className="empty"><h2>No places match.</h2>
      <p>Try a shorter name or remove a filter.</p><button className="button" onClick={clear}>Reset filters</button></div>}
  </>
}

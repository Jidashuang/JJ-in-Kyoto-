"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowLeft,ArrowRight,ArrowUpRight} from "lucide-react";
import {VenuePhoto} from "@/components/media/VenuePhoto";
import {getVenuePhoto,photoPresentation} from "@/lib/venue-photos";
import {folio} from "@/lib/guide-format";

const plates=[
  {slug:"",title:"Ginkaku-ji in the rain",ja:"銀閣寺",href:"/about"},
  {slug:"rokuyosha-basement",title:"Rokuyosha Basement",ja:"六曜社 地下店",href:"/places/rokuyosha-basement"},
  {slug:"shoseien",title:"Shosei-en Garden",ja:"渉成園",href:"/places/shoseien"},
  {slug:"funaoka-onsen",title:"Funaoka Onsen",ja:"船岡温泉",href:"/places/funaoka-onsen"},
].filter(p=>!p.slug||getVenuePhoto(p.slug));

export function Cover(){
  const [page,set]=useState(0);
  const plate=plates[page];
  const captureYear=plate.slug?photoPresentation(plate.slug).year:undefined;
  return <section className="cover" aria-label="Kyoto in photographs">
    <div className="plate" key={plate.href}>
      {plate.slug?<VenuePhoto slug={plate.slug} sizes="100vw"/>:
      <Image src="/images/field-notes/ginkakuji-rain.jpg" alt="Rain over the rooftops and gardens of Ginkaku-ji, Kyoto" fill sizes="100vw" preload/>}
    </div>
    <div className="wrap cover-inner">
      <div className="cover-title">
        <p className="eyebrow">A personal city guide <span lang="ja">京都案内</span></p>
        <h1>Kyoto, <em>slowly.</em></h1>
        <p>Old coffee rooms, independent shops and half-day walks through the city I call home.</p>
        <div className="actions"><Link href="/places" className="button light">Explore places <ArrowRight size={17}/></Link><Link className="textlink" href="/map">Pick a walk <ArrowUpRight size={16}/></Link></div>
      </div>
      <div className="cover-bottom">
        <div className="plate-credit" aria-live="polite">
          <Link href={plate.href}>{plate.title} <ArrowUpRight size={13}/></Link>
          <span lang="ja">{plate.ja}</span>
          {plate.slug?<Link href="/photo-credits">Photo: {getVenuePhoto(plate.slug)?.creator}{captureYear?" · "+captureYear:""}</Link>:<span>Photo: JJ</span>}
        </div>
        {plates.length>1&&<div className="plate-controls">
          <button onClick={()=>set((page+plates.length-1)%plates.length)} aria-label="Previous photograph"><ArrowLeft size={17}/></button>
          <span>{folio(page+1)} / {folio(plates.length)}</span>
          <button onClick={()=>set((page+1)%plates.length)} aria-label="Next photograph"><ArrowRight size={17}/></button>
        </div>}
      </div>
    </div>
  </section>
}

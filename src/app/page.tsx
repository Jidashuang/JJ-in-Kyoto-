import Link from "next/link";
import {ArrowRight,Search} from "lucide-react";
import {Cover} from "@/components/guide/Cover";
import {Entries} from "@/components/guide/Entries";
import {SectionTitle,Districts,WalkBand,StoryList} from "@/components/guide/Guide";
import {areas,directory,lookup} from "@/lib/field-guide";
import {getVenuePhoto} from "@/lib/venue-photos";
import {features} from "@/data/features";

export default function Home(){
  const picks=lookup(["rokuyosha-basement","ippodo-kyoto-main-store","funaoka-onsen","smart-coffee","francois-kissaten","shoseien"]).filter(s=>getVenuePhoto(s.slug)).slice(0,3);
  const neighborhoods=["higashiyama","kawaramachi","shichijo"].flatMap(slug=>areas.filter(a=>a.slug===slug));
  return <>
    <Cover/>
    <div className="quick"><div className="wrap">
      <form action="/places" role="search">
        <Search size={19}/><input name="q" placeholder="Find a place or neighborhood" aria-label="Search Kyoto in English or Japanese" type="search" maxLength={160}/>
        <button aria-label="Search"><ArrowRight size={19}/></button>
      </form>
      <nav aria-label="Popular searches">
        <Link href="/places?intent=coffee-tea">Coffee & tea</Link><Link href="/places?intent=lunch-dinner">Food</Link>
        <Link href="/places?category=Books">Books</Link><Link href="/places?category=Craft">Craft</Link>
        <Link href="/places?intent=culture-sights">Sights</Link>
      </nav>
    </div></div>
    <div className="wrap page home">
      <section><SectionTitle label="01 / The shortlist" title="Worth a detour" href="/places" action={"All "+directory.length+" places"}/><Entries items={picks}/></section>
      <WalkBand area={areas.find(a=>a.slug==="kawaramachi")!}/>
      <section><SectionTitle label="02 / Neighborhoods" title="Pick a corner of Kyoto" href="/neighborhoods" action={"All "+areas.length+" neighborhoods"}/><Districts items={neighborhoods}/></section>
      <section><SectionTitle label="03 / Field notes" title="Stories from the city" href="/features" action="All stories"/><StoryList items={features.slice(0,3)}/></section>
    </div>
  </>
}

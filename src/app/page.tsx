import Link from "next/link";
import {ArrowRight,Search} from "lucide-react";
import {Cover,type Plate} from "@/components/guide/Cover";
import {Entries} from "@/components/guide/Entries";
import {SectionTitle,Districts,WalkBand,StoryList} from "@/components/guide/Guide";
import {areas,directory,lookup,freshCover,storyCover} from "@/lib/field-guide";
import {getVenuePhoto} from "@/lib/venue-photos";
import {features} from "@/data/features";
import {currentIssue} from "@/data/issue";

// Re-rendered daily, so a new issue goes up on its start date without a deploy.
export const revalidate = 86400;

export default function Home(){
  const issue=currentIssue();
  // Each picture appears once on this page: sections skip places already pictured above them.
  const used=new Set<string>();
  const claim=(slug?:string)=>{if(slug)used.add(slug)};
  const plates:Plate[]=issue.plates.flatMap(slug=>{
    if(!slug)return [{slug:"",title:"Ginkaku-ji in the rain",ja:"銀閣寺",href:"/about"}];
    const stop=lookup([slug])[0];
    if(!stop||!getVenuePhoto(slug))return [];
    claim(slug);
    return [{slug,title:stop.name,ja:stop.titleJa??"",href:"/places/"+slug}];
  });
  const picks=lookup(issue.picks).filter(s=>getVenuePhoto(s.slug)&&!used.has(s.slug)).slice(0,3);
  picks.forEach(s=>claim(s.slug));
  const walk=areas.find(a=>a.slug===issue.walk)??areas[0];
  const neighborhoods=issue.neighborhoods.flatMap(slug=>areas.filter(a=>a.slug===slug)).slice(0,3).map(a=>{
    const cover=freshCover([...a.local,...a.stops],used);
    claim(cover?.slug);
    return {...a,cover};
  });
  const stories=issue.stories.flatMap(slug=>features.filter(f=>f.slug===slug)).slice(0,3);
  const covers=Object.fromEntries(stories.map(story=>{
    const cover=storyCover(story,used);
    claim(cover?.slug);
    return [story.slug,cover];
  }));
  return <>
    <Cover plates={plates} issue={issue}/>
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
      <section><SectionTitle label={"01 / The "+issue.season+" shortlist"} title="Worth a detour" href="/places" action={"All "+directory.length+" places"}/><Entries items={picks}/></section>
      <WalkBand area={walk}/>
      <section><SectionTitle label="02 / Neighborhoods" title="Pick a corner of Kyoto" href="/neighborhoods" action={"All "+areas.length+" neighborhoods"}/><Districts items={neighborhoods}/></section>
      <section><SectionTitle label="03 / Field notes" title="Stories from the city" href="/features" action="All stories"/><StoryList items={stories} covers={covers}/></section>
    </div>
  </>
}

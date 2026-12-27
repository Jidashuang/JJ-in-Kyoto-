import type {Metadata} from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {PageTitle, StoryList} from "@/components/guide/Guide";
import {features} from "@/data/features";
export const metadata:Metadata=pageMetadata({title:"Stories",description:"Notes on Kyoto’s coffee rooms, workshops, bookshops and baths.",path:"/features"});
export default function Features(){
  return <div className="wrap page">
    <PageTitle title="Stories" label="Field notes" ja="京都随筆" description="A city seen from a coffee counter, a riverside bench or the shelves of a small bookshop."/>
    <StoryList items={features}/>
  </div>
}

import type {Metadata} from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {places} from "@/data/places";
import {directory,stopFor} from "@/lib/field-guide";
import {isReference} from "@/lib/guide-format";
import {Planner} from "@/components/guide/Planner";
import {PageTitle} from "@/components/guide/Guide";
export const metadata:Metadata={...pageMetadata({title:"My walk",description:"Reorder your saved stops, then open the route in Google Maps.",path:"/plan"}),robots:{index:false}};
export default function PlanPage(){
  return <div className="wrap page">
    <PageTitle label="Saved places" title="My walk" description="Reorder your stops, send a walk link to your phone, or open the route in Google Maps. Bookmarks stay in this browser."/>
    <Planner directory={[...directory,...places.filter(isReference).map(stopFor)]}/>
  </div>
}

import type {Metadata} from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {PageTitle,Districts} from "@/components/guide/Guide";
import {areas} from "@/lib/field-guide";
export const metadata:Metadata=pageMetadata({title:"Neighborhoods",description:"A field guide to Kyoto by neighborhood, with a half-day walk for each.",path:"/neighborhoods"});
export default function Neighborhoods(){
  return <div className="wrap page">
    <PageTitle title="Neighborhoods" label="The city by area" ja="街を歩く" description="Pick a neighborhood for the morning, lunch or late afternoon. Each has a walk to try and places to save along the way."/>
    <Districts items={areas}/>
  </div>
}

import type {Metadata} from "next";
import {PageTitle,Districts} from "@/components/guide/Guide";
import {areas} from "@/lib/field-guide";
export const metadata:Metadata={title:"Neighborhoods",description:"A field guide to Kyoto by neighborhood.",alternates:{canonical:"/neighborhoods"}};
export default function Neighborhoods(){
  return <div className="wrap page">
    <PageTitle title="Neighborhoods" label="The city by area" ja="街を歩く" description="Pick a neighborhood for the morning, lunch or late afternoon. Each has a walk to try and places to save along the way."/>
    <Districts items={areas}/>
  </div>
}

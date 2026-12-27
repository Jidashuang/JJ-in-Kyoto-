import type {Metadata} from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {directory} from "@/lib/field-guide";
import {PageTitle} from "@/components/guide/Guide";
import PlacesClientPage from "./PlacesClientPage";
import {connection} from "next/server";

export const metadata:Metadata=pageMetadata({title:"Places",description:"Find Kyoto coffee shops, bookshops, workshops, restaurants and gardens by name or neighborhood.",path:"/places"});
export default async function PlacesPage(){
  await connection();
  return <div className="wrap page">
    <PageTitle label="The directory" title="Places" ja="京都の店と名所" description="Coffee rooms, bookshops, workshops and gardens across the city. Save a stop and build a walk around it."/>
    <PlacesClientPage places={directory}/>
  </div>
}

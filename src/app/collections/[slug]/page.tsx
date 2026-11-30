import { notFound } from "next/navigation";
import pages from "@/data/pages.json";
import { PageView } from "@/components/sites/wolf/Site";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return pages.filter(p=>p.route.startsWith("collections/")).map(p=>({slug:p.route.split("/")[1]}));}
export default async function CollectionPage({params}:Props){const {slug}=await params;const page=pages.find(p=>p.route===`collections/${slug}`);if(!page)notFound();return <PageView page={page}/>;}

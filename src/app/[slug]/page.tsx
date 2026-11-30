import { notFound } from "next/navigation";
import pages from "@/data/pages.json";
import { PageView } from "@/components/sites/wolf/Site";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return pages.filter(p=>p.route&& !p.route.includes("/")).map(p=>({slug:p.route}));}
export default async function RoutePage({params}:Props){const {slug}=await params;const page=pages.find(p=>p.route===slug);if(!page)notFound();return <PageView page={page}/>;}

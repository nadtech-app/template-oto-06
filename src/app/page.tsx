import pages from "@/data/pages.json";
import { PageView } from "@/components/sites/wolf/Site";
export default function HomePage(){const page=pages.find(p=>p.type==="index");return page?<PageView page={page}/>:null;}

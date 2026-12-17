"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
export default function WorkflowNav(){
 const pathname=usePathname();
 return <nav className="issuer-nav" aria-label="Credential tools">{[["/upload","Process PDF"],["/verify","Verify"],["/dashboard","Issuer workspace"]].map(([url,label])=><Link key={url} href={url} aria-current={pathname===url?"page":undefined}>{label}</Link>)}</nav>
}
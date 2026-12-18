"use client";
import {useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
export default function WorkflowNav(){
 const pathname=usePathname();
 const [out,setOut]=useState(""),[working,setWorking]=useState(false);
 async function compare(files: FileList|null){
   setOut("");
   if(!files||files.length!==2){setOut("Select exactly two documents.");return}
   const pair=Array.from(files);
   if(pair.some(f=>f.size>25*1024*1024)){setOut("Choose files up to 25 MB each.");return}
   setWorking(true);
   try{
     const hashes=await Promise.all(pair.map(async f=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await f.arrayBuffer())),x=>x.toString(16).padStart(2,"0")).join("")));
     setOut((hashes[0]===hashes[1]?"Matching fingerprints":"Different fingerprints")+"\n"+pair.map((f,i)=>f.name+"\n"+hashes[i]).join("\n"));
   } catch {setOut("Unable to read both files. Select them again.")} finally {setWorking(false)}
 }
 return <><nav className="issuer-nav" aria-label="Credential tools">{[["/upload","Process PDF"],["/verify","Verify"],["/dashboard","Issuer workspace"]].map(([url,label])=><Link key={url} href={url} aria-current={pathname===url?"page":undefined}>{label}</Link>)}</nav><details className="ec-pair"><summary>Compare files</summary><div><strong>Do these documents match?</strong><p>Select two files together. Only their bytes are compared on this device. Issuer status is checked separately in Verify.</p><input aria-label="Select two documents" type="file" multiple disabled={working} onChange={e=>void compare(e.target.files)}/><output aria-live="polite">{working?"Comparing…":out}</output></div></details></>
}
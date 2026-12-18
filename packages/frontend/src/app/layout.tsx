import WorkflowNav from "./WorkflowNav";
import type {Metadata} from "next";
import "./globals.css";
import {Providers} from "./providers";
import {WalletButton} from "./WalletButton";
import Link from "next/link";
export const metadata:Metadata={title:"EduChain | Academic credential verification",description:"Document fingerprinting and blockchain registry checks"};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><style>{`a.rr-orbit {
  position:fixed; right:max(16px,env(safe-area-inset-right)); bottom:calc(20px + env(safe-area-inset-bottom)); z-index:99;
  display:grid; place-items:center; width:46px; height:46px; box-sizing:border-box; padding:0; margin:0;
  background:linear-gradient(145deg,#27334a,#09101c); color:white; border:1px solid #ffffffb0; border-radius:50%;
  box-shadow:0 4px 16px #07132638,inset 0 1px 1px #ffffff30; text-decoration:none;
  font:800 16px/1 system-ui,sans-serif; letter-spacing:-1px; pointer-events:auto;
}
a.rr-orbit::before { content:"Portfolio"; position:absolute; right:calc(100% + 9px); top:50%; transform:translate(5px,-50%); opacity:0; pointer-events:none; background:#101929; color:#fff; padding:9px 13px; border-radius:10px; font:600 13px/1.2 system-ui,sans-serif; letter-spacing:normal; box-shadow:0 4px 16px #07132624 }
a.rr-orbit:is(:hover,:focus-visible) { color:white; text-decoration:none; outline:2px solid #63dccc; outline-offset:2px }
a.rr-orbit:is(:hover,:focus-visible)::before { opacity:1; transform:translate(0,-50%) }
@media(prefers-reduced-motion:no-preference){a.rr-orbit::before{transition:opacity .18s,transform .18s}}
`}</style>
<a className="rr-orbit" aria-label="RR — Portfolio" href="https://ruthvik-portfolio-gules.vercel.app/#projects" target="_blank" rel="noopener noreferrer">RR</a><Providers><div className="min-h-screen bg-slate-950 text-slate-100"><header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4"><Link href="/" className="text-lg font-bold">EduChain</Link><WorkflowNav/><WalletButton/></header>{children}</div></Providers></body></html>;}

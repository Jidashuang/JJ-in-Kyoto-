"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useRef,useState} from "react";
import {Menu, X, Search} from "lucide-react";
import {WalkLink} from "@/components/guide/Planner";
import {Masthead, nav} from "./Masthead";

export function Header(){
  const path=usePathname();
  return <MenuBar key={path} path={path}/>
}
function MenuBar({path}:{path:string}){
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  return <header className="site-head" onKeyDown={e=>{if(e.key==="Escape"&&open){setOpen(false);trigger.current?.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="wrap header-inner">
      <Masthead/>
      <nav className={open?"menu open":"menu"} aria-label="Main" id="guide-menu">
        {nav.map(([href,label])=><Link href={href} key={href} aria-current={path.startsWith(href)?"page":undefined} onClick={()=>setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="head-actions">
        <Link href="/places#find" aria-label="Search places" className="search-link" onClick={()=>setOpen(false)}><Search size={19}/></Link>
        <WalkLink active={path==="/plan"}/>
        <button ref={trigger} type="button" className="mobile-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="guide-menu" onClick={()=>setOpen(!open)}>
          {open?<X size={22}/>:<Menu size={22}/>}
        </button>
      </div>
    </div>
  </header>
}

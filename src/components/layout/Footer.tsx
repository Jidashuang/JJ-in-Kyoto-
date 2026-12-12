import Link from "next/link";
import {ArrowUp} from "lucide-react";
import {Masthead,nav} from "./Masthead";
export function Footer(){
  return <footer className="site-foot"><div className="wrap">
    <div className="foot-top"><Masthead/><nav aria-label="Footer">{nav.map(([href,label])=><Link href={href} key={href}>{label}</Link>)}</nav>
    <a href="#top" className="to-top" aria-label="Back to top"><ArrowUp size={19}/></a></div>
    <div className="foot-bottom"><span>© {new Date().getFullYear()} Kyoto by JJ</span><span lang="ja">京都の街歩き</span><Link href="/photo-credits">Image credits ↗</Link></div>
  </div></footer>
}

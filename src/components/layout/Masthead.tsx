import Link from "next/link";
export const nav=[["/places","Places"],["/neighborhoods","Neighborhoods"],["/map","Half-day walks"],["/features","Stories"],["/about","About"]];
export function Masthead(){
  return <Link className="brand" href="/" aria-label="Kyoto by JJ home">
    <svg aria-hidden="true" viewBox="0 0 40 40" width="35" height="35" fill="none">
      <circle cx="20" cy="20" r="19" fill="currentColor"/>
      <g stroke="#fff8e8" strokeWidth="1.6" strokeLinecap="round">
        <path d="M8 14q12 2.2 24 0M8 19h24M14 15l-2 15m14-15 2 15M19 15v4m2-4v4M7 25q6-3 13 0t13 0M10 29q5-2 10 0t10 0"/>
      </g><circle cx="20" cy="9.3" r="2.9" fill="#fff8e8"/>
    </svg>
    <span>Kyoto <i>by</i> JJ</span>
  </Link>
}

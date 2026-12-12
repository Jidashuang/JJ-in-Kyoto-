import { ImageResponse } from "next/og";

export const cardSize = { width: 1200, height: 630 };

export function socialCard({label,title,description}: {label:string; title:string; description?:string}) {
  const copy=description?.trim().replace(/\s+/g," ");
  const line=copy && copy.length>144 ? copy.slice(0,141).trimEnd()+"…" : copy;
  return new ImageResponse(<div style={{
    display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",
    padding:"63px 72px",background:"#f3eee2",color:"#29382d",fontFamily:"Georgia, serif",borderTop:"22px solid #25362b",
  }}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:20,letterSpacing:4,color:"#8e422d",borderBottom:"1px solid #d1ccbc",paddingBottom:20}}>
      <span>KYOTO BY JJ</span><span>{label}</span>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:22,marginTop:6}}>
      <div style={{fontSize:title.length>27?65:85,lineHeight:1.06,fontWeight:600,maxWidth:1040}}>{title}</div>
      {line && <div style={{fontSize:29,lineHeight:1.35,maxWidth:880,color:"#495a50"}}>{line}</div>}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:13,color:"#8e422d",fontSize:22,letterSpacing:4}}><span>A PERSONAL CITY GUIDE</span></div>
  </div>, cardSize);
}

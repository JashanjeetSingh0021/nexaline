'use client';
import { useEffect, useRef, useState } from 'react';
export default function MediaStage({ images=[], label='Infrastructure view' }){
 const [active,setActive]=useState(0); const [xy,setXy]=useState({x:0,y:0}); const ref=useRef(null);
 useEffect(()=>{ const t=setInterval(()=>setActive(a=>(a+1)%images.length),4200); return()=>clearInterval(t)},[images.length]);
 function move(e){ const r=ref.current?.getBoundingClientRect(); if(!r)return; const px=(e.clientX-r.left)/r.width-.5; const py=(e.clientY-r.top)/r.height-.5; setXy({x:px*18,y:py*-12}); }
 return <div ref={ref} onPointerMove={move} onPointerLeave={()=>setXy({x:0,y:0})} className="media-stage" style={{'--rx':`${xy.y}deg`,'--ry':`${xy.x}deg`}}>
   <div className="media-depth media-depth-a"></div><div className="media-depth media-depth-b"></div>
   <div className="media-frame">
    {images.map((src,i)=><img key={src} className={i===active?'active':''} src={src} alt={`${label} ${i+1}`} loading={i===0?'eager':'lazy'}/>) }
    <div className="media-shine"></div><div className="scanline"></div>
    <div className="media-label"><span>{label}</span><strong>{active+1}/{images.length}</strong></div>
   </div>
   <div className="media-dots">{images.map((_,i)=><button key={i} onClick={()=>setActive(i)} className={i===active?'active':''} aria-label={`View ${i+1}`}/>)}</div>
 </div>
}

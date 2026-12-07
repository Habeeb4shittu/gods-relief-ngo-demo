'use client';
import type { CSSProperties } from 'react';

const causes = [
  {name:'Education',caption:'Room to learn',image:'/images/nigeria-classroom.jpg'},
  {name:'Livelihoods',caption:'Skills to grow',image:'/images/mentoring.jpg'},
  {name:'Community',caption:'Stronger together',image:null},
];

export function HopeScene({onSelect}:{onSelect:(index:number)=>void}){
 return <div className="hope-scene" role="group" aria-label="Our connected areas of work. Select a programme to explore it.">
  <div className="hope-orbit-lines" aria-hidden="true"><span/><span/><span/></div>
  <div className="hope-core" aria-hidden="true">
   <div className="hope-ripple"/><div className="hope-ripple second"/>
   <div className="hope-heart"><svg viewBox="0 0 120 110" fill="none"><path d="M60 94 18 54C-6 29 26-5 50 17l10 10 10-10c24-22 56 12 32 37L60 94Z" fill="currentColor"/><path d="M26 35c0-8 8-13 15-10" stroke="#eafff3" strokeWidth="5" strokeLinecap="round"/></svg></div>
   <span>Hope grows<br/><strong>together.</strong></span>
  </div>
  {causes.map((cause,index)=><div className="hope-track" key={cause.name} style={{'--angle':`${index*120}deg`} as CSSProperties}>
   <div className="hope-position"><a href="#programmes" className="hope-card" onClick={()=>onSelect(index)}>
    {cause.image?<img src={cause.image} alt="" width="120" height="90"/>:<div className="hope-people" aria-hidden="true"><svg viewBox="0 0 120 80" fill="none"><circle cx="60" cy="24" r="12" fill="#113524"/><circle cx="25" cy="32" r="9" fill="#41815c"/><circle cx="95" cy="32" r="9" fill="#41815c"/><path d="M37 73V60a23 23 0 0 1 46 0v13" fill="#113524"/><path d="M7 73V60a18 18 0 0 1 28-15M113 73V60a18 18 0 0 0-28-15" fill="#41815c"/></svg></div>}
    <strong>{cause.name}</strong><span>{cause.caption}</span>
   </a></div>
  </div>)}
  <span className="hope-scene-caption">One act of care. Endless possibility.</span>
 </div>;
}

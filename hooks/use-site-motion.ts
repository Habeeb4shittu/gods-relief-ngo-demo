'use client';
import { useEffect, useState } from 'react';
const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
export function useSiteMotion(){
 const [paused,setPaused]=useState(false),[reduced,setReduced]=useState(true),[section,setSection]=useState('');
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>setReduced(media.matches);update();media.addEventListener('change',update);
  try{setPaused(localStorage.getItem('common-ground-motion')==='paused')}catch{}
  return()=>media.removeEventListener('change',update);
 },[]);
 const enabled=!paused&&!reduced;
 useEffect(()=>{
  document.documentElement.dataset.motion=enabled?'on':'off';
  const activeAnimations=new Set<Animation>();
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target as HTMLElement;el.classList.add('visible');
    if(enabled && !el.dataset.revealed && typeof el.animate==='function'){
     const image=el.classList.contains('involved-image');
     const title=el.tagName==='H2';
     const frames=image?[{clipPath:'inset(10% 4% 10% 4%)',transform:'scale(.98)'},{clipPath:'inset(0% 0% 0% 0%)',transform:'scale(1)'}]:title?[{opacity:.35,transform:'translateY(28px)'},{opacity:1,transform:'translateY(0)'}]:[{opacity:.45,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}];
     const a=el.animate(frames,{duration:image?750:title?650:450,easing:ease});activeAnimations.add(a);a.finished.catch(()=>{}).finally(()=>activeAnimations.delete(a));
    }
    el.dataset.revealed='true';observer.unobserve(el);
   });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  let frame=0;
  const photo=document.querySelector<HTMLElement>('.hero-photo');
  const progress=document.querySelector<HTMLElement>('.reading-progress');
  const update=()=>{frame=0;const max=document.documentElement.scrollHeight-window.innerHeight;progress?.style.setProperty('transform',`scaleX(${max>0?window.scrollY/max:0})`);
   if(photo&&enabled){const r=photo.getBoundingClientRect();if(r.bottom>0&&r.top<window.innerHeight){const p=Math.max(0,Math.min(1,(window.innerHeight-r.top)/(window.innerHeight+r.height)));photo.style.setProperty('--photo-scale',String(1.09-p*.09));photo.style.setProperty('--photo-inset',`${Math.max(0,3-p*6)}%`);}}
  };
  const schedule=()=>{if(!frame&&!document.hidden)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();
  return()=>{observer.disconnect();cancelAnimationFrame(frame);activeAnimations.forEach(a=>a.cancel());window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)};
 },[enabled]);
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setSection(e.target.id)},{rootMargin:'-18% 0px -62% 0px'});
  document.querySelectorAll('main section[id]').forEach(e=>observer.observe(e));return()=>observer.disconnect();
 },[]);
 function toggle(){setPaused(v=>{try{localStorage.setItem('common-ground-motion',!v?'paused':'on')}catch{}return !v})}
 return {enabled,toggle,reduced,section};
}

'use client';
import {useId,useState} from 'react';
export function FaqItem({question,answer}:{question:string;answer:string}){
 const [open,setOpen]=useState(false);const id=useId();
 return <article className={'faq-item reveal'+(open?' expanded':'')}><h3><button type="button" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(!open)}>{question}<svg aria-hidden="true" className="faq-icon" width="22" height="22" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></button></h3><div className="faq-answer" id={id} inert={!open} aria-hidden={!open}><div><p>{answer}</p></div></div></article>
}

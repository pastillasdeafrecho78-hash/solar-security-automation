import { useEffect, useRef, useState } from "react";
import { experiencePhotos } from "../experience";
import { Arrow } from "./Arrow";
export function ExperienceGallery({serviceId}:{serviceId:string}) {
 const group=serviceId==="paneles-solares"?"solar":serviceId==="aire-acondicionado"?"aire":"mixed";
 const solarPhotos=experiencePhotos.filter(p=>p.group==="solar");
 const airPhotos=experiencePhotos.filter(p=>p.group==="aire");
 const interleave=(first:readonly (typeof experiencePhotos)[number][],second:readonly (typeof experiencePhotos)[number][])=>Array.from({length:Math.max(first.length,second.length)},(_,index)=>[first[index],second[index]]).flat().filter(photo=>photo!==undefined);
 const mixedPhotos=serviceId==="portones-electricos"
  ?interleave(airPhotos.slice(2),solarPhotos)
  :interleave(airPhotos.slice(1),solarPhotos);
 const photos=group==="mixed"?mixedPhotos:experiencePhotos.filter(p=>p.group===group);
 const [selected,setSelected]=useState<number|null>(null);
 const [edges,setEdges]=useState({start:true,end:false});
 const [activeIndex,setActiveIndex]=useState(0);
 const [paused,setPaused]=useState(false);
 const region=useRef<HTMLElement>(null);
 const track=useRef<HTMLDivElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const photo=selected===null ? null : photos[selected];
 useEffect(()=>{
  const el=track.current;if(!el)return;
  const update=()=>{
   setEdges({start:el.scrollLeft<4,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-4});
   setActiveIndex(Math.min(photos.length-1,Math.round(el.scrollLeft/Math.max(1,el.clientWidth))));
  };
  const observer=new ResizeObserver(update);observer.observe(el);el.addEventListener("scroll",update,{passive:true});update();
  return()=>{observer.disconnect();el.removeEventListener("scroll",update);};
 },[]);
 useEffect(()=>{
  if(paused || selected!==null || photos.length<2)return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const timer=window.setInterval(()=>{
   const el=track.current;
   if(!el || motion.matches || document.hidden || region.current?.matches(":hover, :focus-within"))return;
   const bounds=el.getBoundingClientRect();
   if(bounds.bottom<=0 || bounds.top>=innerHeight)return;
   const step=el.firstElementChild?.getBoundingClientRect().width ?? el.clientWidth;
   const end=el.scrollLeft+el.clientWidth>=el.scrollWidth-4;
   el.scrollTo({left:end?0:el.scrollLeft+step,behavior:end?"instant":"smooth"});
  },4500);
  return()=>clearInterval(timer);
 },[paused,selected,photos.length]);
 function slide(direction:number){
  const el=track.current;
  if(!el)return;
  setPaused(true);
  const step=el.firstElementChild?.getBoundingClientRect().width ?? el.clientWidth;
  el.scrollBy({left:direction*step,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
 function open(index:number){setSelected(index);dialog.current?.showModal();}
 function close(){dialog.current?.close();setSelected(null);}
 function change(direction:number){setSelected(index=>index===null?0:(index+direction+photos.length)%photos.length);}
 useEffect(()=>{
  if(selected===null)return;
  const old=document.body.style.overflow;document.body.style.overflow="hidden";
  return()=>{document.body.style.overflow=old;};
 },[selected]);
 return <section ref={region} className="experience experience-detail-gallery" aria-labelledby="experience-title">
  <div className="experience-heading"><div><h2 id="experience-title">Nuestra experiencia</h2></div><div className="gallery-controls"><button type="button" className="gallery-pause" onClick={()=>setPaused(value=>!value)}>{paused?"Reproducir":"Pausar"}</button><button type="button" disabled={edges.start} onClick={()=>slide(-1)} aria-label="Ver fotos anteriores"><Arrow back/></button><button type="button" disabled={edges.end} onClick={()=>slide(1)} aria-label="Ver más fotos"><Arrow/></button></div></div>
  <div className="experience-stage">
   <div ref={track} className="experience-track" aria-label="Fotografías de nuestros trabajos" tabIndex={0} onPointerDown={()=>setPaused(true)}>
    {photos.map((p,index)=><button type="button" className="experience-photo" key={p.id} onClick={()=>open(index)} aria-label={`Ampliar: ${p.title}`}><span className="experience-image"><img src={`/images/experience/${String(p.id).padStart(3,"0")}-thumb.webp`} alt={p.title} width={p.width} height={p.height} loading={index<2?"eager":"lazy"}/></span></button>)}
   </div>
   <button type="button" className="photo-expand" onClick={()=>open(activeIndex)} aria-label={`Ampliar: ${photos[activeIndex]?.title??"foto"}`}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/></svg></button>
  </div>
  <dialog ref={dialog} className="photo-dialog" aria-labelledby="large-photo-title" onClose={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)close();}} onKeyDown={event=>{if(event.key==="ArrowRight"){event.preventDefault();change(1);}if(event.key==="ArrowLeft"){event.preventDefault();change(-1);}}}>
   {photo && <div className="photo-viewer"><header><span id="large-photo-title" className="sr-only">{photo.title}</span><button type="button" onClick={close} autoFocus aria-label="Cerrar fotografía">Cerrar <span aria-hidden="true">×</span></button></header><div className="photo-viewer-stage"><button type="button" className="viewer-prev" onClick={()=>change(-1)} aria-label="Fotografía anterior"><Arrow back/></button><img key={photo.id} src={`/images/experience/${String(photo.id).padStart(3,"0")}.webp`} alt={photo.title} width={photo.width} height={photo.height}/><button type="button" className="viewer-next" onClick={()=>change(1)} aria-label="Fotografía siguiente"><Arrow/></button></div></div>}
  </dialog>
 </section>;
}

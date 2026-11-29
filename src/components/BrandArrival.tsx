import { useEffect, useState } from "react";
import { BrandLinks } from "./BrandLinks";
let arrivalPlayed=false;
function shouldPlay(){
 return !arrivalPlayed && matchMedia("(min-width: 701px) and (prefers-reduced-motion: no-preference)").matches;
}
/** The same mark remains at the grid intersection after its backdrop disappears. */
export function BrandArrival(){
 const [phase,setPhase]=useState<"opening"|"revealing"|"settled">(()=>shouldPlay()?"opening":"settled");
 useEffect(()=>{
  arrivalPlayed=true;
  if(phase!=="opening")return;
  const reveal=window.setTimeout(()=>setPhase("revealing"),650);
  const finish=window.setTimeout(()=>setPhase("settled"),1450);
  const skip=(event:KeyboardEvent)=>{if(event.key==="Escape")setPhase("settled");};
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const preference=()=>{if(reduce.matches)setPhase("settled");};
  window.addEventListener("keydown",skip);reduce.addEventListener("change",preference);
  return ()=>{clearTimeout(reveal);clearTimeout(finish);window.removeEventListener("keydown",skip);reduce.removeEventListener("change",preference);};
 // One entrance per mounted homepage; phase changes must not cancel its finish timer.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 return <>
  {phase!=="settled" && <div className={`brand-arrival-veil ${phase}`} aria-hidden="true"/>}
  <div className={`intersection-brand ${phase}`} inert={phase !== "settled"}>
   <div className="intersection-lockup">
    <img className="intersection-symbol" src="/brand/simbolo.svg" alt="" width="88" height="82"/>
    <img className="intersection-wordmark" src="/brand/nombre.svg" alt="Solar Security Automation" width="220" height="32"/>
   </div>
   <BrandLinks/>
  </div>
 </>;
}

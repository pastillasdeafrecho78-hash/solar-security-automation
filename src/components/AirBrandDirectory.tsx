import { useEffect, useRef, useState } from "react";
import { airBrands } from "../airBrands";
import { waLink } from "../contact";
import { Arrow } from "./Arrow";

export function AirBrandDirectory() {
 const track = useRef<HTMLUListElement>(null);
 const [paused, setPaused] = useState(false);

 useEffect(() => {
  const carousel = track.current;
  if (!carousel || paused) return;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const advance = window.setInterval(() => {
   if (reducedMotion.matches || carousel.matches(":hover, :focus-within")) return;
   const end = carousel.scrollWidth - carousel.clientWidth;
   const first = carousel.children[0];
   const second = carousel.children[1];
   const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
   const next = carousel.scrollLeft >= end - 2 ? 0 : Math.min(end, carousel.scrollLeft + step);
   carousel.scrollTo({left: next, behavior: "smooth"});
  }, 4500);
  return () => window.clearInterval(advance);
 }, [paused]);

 const otherBrand = waLink("Hola, busco un aire acondicionado de otra marca. ¿Me pueden decir qué opciones manejan y si ofrecen instalación?");
 return <section id="catalogo-equipos" className="product-catalog air-brand-directory" aria-labelledby="catalog-title">
  <div className="catalog-heading">
   <div>
    <h2 id="catalog-title" tabIndex={-1}>Marcas de aire acondicionado</h2>
    <p>Elige una marca para consultar modelos disponibles, precio e instalación.</p>
   </div>
  </div>
  <ul ref={track} className="air-brand-cards" aria-label="Marcas de aire acondicionado">
   {airBrands.map(({name,colorLogo}) => <li key={name}>
    <div className="air-brand-card-logo"><img src={colorLogo} alt={name} width="180" height="70"/></div>
    <a className="primary-link" href={waLink(`Hola, me interesa un aire acondicionado ${name}. ¿Qué modelos tienen disponibles y cuánto cuesta el equipo? También quisiera cotizar la instalación por separado.`)} target="_blank" rel="noopener noreferrer">
     Preguntar por {name} <Arrow/>
    </a>
   </li>)}
  </ul>
  <div className="air-brand-actions">
   <a className="call-link" href={otherBrand} target="_blank" rel="noopener noreferrer">Preguntar por otra marca <Arrow/></a>
   <button type="button" className="air-brand-pause" onClick={()=>setPaused(value=>!value)}>{paused ? "Reanudar carrusel" : "Pausar carrusel"}</button>
  </div>
 </section>;
}

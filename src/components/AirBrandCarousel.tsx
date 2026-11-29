import { airBrands } from "../airBrands";
import { waLink } from "../contact";

export function AirBrandCarousel({interactive = false}: {interactive?:boolean}) {
 return <div className="air-brand-carousel">
  <div className="air-brand-track">
   {[false, true].map(repeated => <ul
    key={String(repeated)}
    className={repeated ? "air-brand-set air-brand-repeat" : "air-brand-set"}
    aria-hidden={repeated || undefined}
    aria-label={repeated ? undefined : "Marcas de aire acondicionado"}>
    {airBrands.map(({name,logo})=>{
     const image = <img src={logo} alt={repeated ? "" : name} width="120" height="44"/>;
     const message = `Hola, me interesa un aire acondicionado ${name}. ¿Qué modelos tienen disponibles y cuánto cuesta el equipo? También quisiera cotizar la instalación por separado.`;
     return <li key={name}>{interactive ?
      <a href={waLink(message)} aria-label={`Consultar ${name} por WhatsApp`} target="_blank" rel="noopener noreferrer" tabIndex={repeated ? -1 : undefined}>{image}</a> :
      image}</li>;
    })}
   </ul>)}
  </div>
 </div>;
}

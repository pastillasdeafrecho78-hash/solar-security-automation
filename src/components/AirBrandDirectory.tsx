import { AirBrandCarousel } from "./AirBrandCarousel";
import { waLink } from "../contact";
import { Arrow } from "./Arrow";

export function AirBrandDirectory() {
 const otherBrand = waLink("Hola, busco un aire acondicionado de otra marca. ¿Me pueden decir qué opciones manejan y si ofrecen instalación?");

 return <section id="catalogo-equipos" className="product-catalog air-brand-directory" aria-labelledby="catalog-title">
  <div className="catalog-heading">
   <div>
    <h2 id="catalog-title" tabIndex={-1}>Marcas de aire acondicionado</h2>
    <p>Elige una marca para consultar por WhatsApp qué modelos hay. Puedes pedir el equipo solo o cotizar la instalación.</p>
   </div>
  </div>
  <AirBrandCarousel interactive/>
  <a className="call-link" href={otherBrand} target="_blank" rel="noopener noreferrer">Preguntar por otra marca <Arrow/></a>
 </section>;
}

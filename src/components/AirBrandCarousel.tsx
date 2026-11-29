import { airBrands } from "../airBrands";

export function AirBrandCarousel() {
 return <div className="air-brand-carousel">
  <div className="air-brand-track">
   {[false, true].map(repeated => <ul
    key={String(repeated)}
    className={repeated ? "air-brand-set air-brand-repeat" : "air-brand-set"}
    aria-hidden={repeated || undefined}
    aria-label={repeated ? undefined : "Marcas de aire acondicionado"}>
    {airBrands.map(({name,logo})=><li key={name}>
     <img src={logo} alt={repeated ? "" : name} width="120" height="44"/>
    </li>)}
   </ul>)}
  </div>
 </div>;
}

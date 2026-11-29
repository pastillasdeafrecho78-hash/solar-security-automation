import { LayeredScene } from "./LayeredScene";
import type { Service } from "../services";
export function SceneImage({service}: {service:Service;priority?:boolean}) {
 if(service.id === "paneles-solares" || service.id === "aire-acondicionado") {
  const photo = service.id === "paneles-solares" ? "101" : "102";
  return <div className={`home-photo-scene scene home-photo-${service.id}`} aria-hidden="true">
   <img src={`/images/experience/${photo}.webp`} alt="" width={service.id === "paneles-solares" ? 773 : 1269} height={service.id === "paneles-solares" ? 573 : 1280} fetchPriority="high" decoding="async" />
  </div>;
 }
 return <LayeredScene service={service}/>;
}

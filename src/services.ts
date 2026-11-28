import { readDraft } from "./admin/draft";
export type Service = {
  id: string; title: string; intro: string; description: string;
  image: string; alt: string; category: string; features: string[];
  secondary?: string; illustrative?: boolean; position?: string;
};
export const defaultServices: Service[] = [
  { id: "paneles-solares", title: "Paneles solares", intro: "Tu techo puede generar energía.", description: "Aprovecha la energía solar en tu casa o negocio. Revisamos tu consumo y el espacio disponible para conversar sobre un sistema fotovoltaico adecuado para ti.", image: "/images/services/paneles.webp", secondary: "/images/services/paneles-obra.webp", alt: "Instalación real de paneles solares compartida por Solar Security Automation", category: "Energía para tu espacio", features: ["Revisión de consumo y superficie", "Instalación de paneles fotovoltaicos", "Consulta de mantenimiento y limpieza"], position: "center 55%" },
  { id: "aire-acondicionado", title: "Aire acondicionado", intro: "La temperatura que va contigo.", description: "Compra tu equipo de aire acondicionado o consulta también la instalación. Dinos qué necesitas para tu casa, local u oficina y te ayudamos a elegir.", image: "/images/services/aire.webp", secondary: "/images/services/aire-obra.webp", alt: "Instalación de una unidad interior de aire acondicionado en una fotografía real del cliente", category: "Confort todos los días", features: ["Venta de equipos sin instalación", "Selección de equipo para tu espacio", "Instalación de unidades interiores y exteriores", "Consulta de revisión y mantenimiento"], position: "center 40%" },
  { id: "portones-electricos", title: "Portones eléctricos", intro: "Abre tu espacio con comodidad.", description: "Automatiza el acceso a tu casa o negocio. Cuéntanos cómo es tu portón y revisamos las opciones de instalación y control que se adapten a tu entrada.", image: "/images/services/producto-portones-electricos.webp", alt: "Ilustración de un portón residencial con motor de apertura", category: "Acceso a tu espacio", illustrative: true, features: ["Revisión del portón y del espacio de apertura", "Instalación de automatización", "Orientación sobre controles y uso"] },
  { id: "camaras-de-seguridad", title: "Cámaras y alarmas", intro: "Ten a la vista lo que más importa.", description: "Consulta opciones de videovigilancia y alarmas para tu casa o negocio. Revisamos los accesos y las áreas que quieres proteger para proponer una solución acorde a tu espacio.", image: "/images/services/camaras.webp", alt: "Imagen ilustrativa de una cámara de seguridad exterior", category: "Tu espacio, a la vista", illustrative: true, features: ["Revisión de áreas y puntos de acceso", "Selección e instalación de cámaras", "Alarmas para casas y negocios", "Orientación sobre visualización y uso"] },
];
export const services: Service[] = (new URLSearchParams(location.search).has("borrador") ? readDraft().services : undefined) ?? defaultServices;


export const sceneNames: Record<string, string> = { "portones-electricos": "portones", "paneles-solares": "paneles", "aire-acondicionado": "aire", "camaras-de-seguridad": "camaras" };
export function scene(service: Service) { return `/images/environments/${sceneNames[service.id]}`; }

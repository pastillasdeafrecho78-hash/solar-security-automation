import { DEFAULT_WA, FACEBOOK_URL, PHONE_DISPLAY, waLink } from "../contact";
import { Arrow } from "./Arrow";


export function BrandLinks({ mobile = false }: { mobile?: boolean }) {
  return <nav className="brand-links" aria-label="Contacto y soluciones">
    <a className="brand-whatsapp" href={waLink(DEFAULT_WA)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${PHONE_DISPLAY}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 19.8l1-3.7a8.5 8.5 0 1 1 3.1 3.1L4 19.8Z"/><path d="M9 8c-1.7 1.8 2.6 6.3 4.9 6.1.9-.1 1.4-.6 1.6-1.4l-2.1-1.2-.8.9c-1.1-.5-2-1.4-2.5-2.5l.7-.8L9.8 7.3Z"/></svg>
      {PHONE_DISPLAY}
    </a>
    <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"><b aria-hidden="true">f</b> Facebook</a>
    <a id={mobile ? "more-solutions-mobile" : "more-solutions-desktop"} href="#mas-soluciones">Más soluciones <Arrow/></a>
  </nav>;
}

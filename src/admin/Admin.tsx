import { useState, type ReactNode } from "react";
import { defaultServices } from "../services";
import { defaultProducts } from "../catalog/data";
import { readDraft, saveDraft } from "./draft";
import "./admin.css";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="editor-field"><span>{label}</span>{children}</label>;
}

export default function Admin() {
  const [initial] = useState(readDraft);
  const [services, setServices] = useState(initial.services ?? defaultServices);
  const [products, setProducts] = useState(initial.products ?? defaultProducts);
  const [serviceId, setServiceId] = useState(defaultServices[0].id);
  const [productId, setProductId] = useState(products[0]?.id);
  const [catalog, setCatalog] = useState(false);
  const [status, setStatus] = useState("");
  const [revision, setRevision] = useState(0);
  const [dirty, setDirty] = useState(false);
  const service = services.find(item => item.id === serviceId)!;
  const product = products.find(item => item.id === productId);
  const draft = { services, products };
  const preview = catalog ? "aire-acondicionado" : serviceId;

  function changeService<K extends keyof typeof service>(key: K, value: typeof service[K]) {
    setServices(items => items.map(item => item.id === serviceId ? { ...item, [key]: value } : item));
    setDirty(true);
  }

  function changeProduct<K extends keyof NonNullable<typeof product>>(key: K, value: NonNullable<typeof product>[K]) {
    setProducts(items => items.map(item => item.id === productId ? { ...item, [key]: value } : item));
    setDirty(true);
  }

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "solar-contenido.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="editor">
    <header className="editor-header">
      <img src="/brand/simbolo.svg" alt="" width="36" height="36" />
      <strong>Solar Security Automation</strong>
      <a href="/">Ver sitio actual</a>
    </header>
    <main className="editor-main">
      <h1>Editar el sitio</h1>
      <p>Los borradores se guardan en este navegador. La vista previa muestra los cambios guardados.</p>
      <div className="editor-layout">
        <form onSubmit={event => {
          event.preventDefault();
          try {
            saveDraft(draft);
            setDirty(false);
            setRevision(value => value + 1);
            setStatus("Borrador guardado.");
          } catch {
            setStatus("El navegador no pudo guardar el borrador. Puedes descargar una copia.");
          }
        }}>
          <nav aria-label="Contenido a editar">
            <button type="button" aria-pressed={!catalog} onClick={() => setCatalog(false)}>Servicios</button>
            <button type="button" aria-pressed={catalog} onClick={() => setCatalog(true)}>Catálogo</button>
          </nav>
          {!catalog ? <>
            <Field label="Servicio"><select value={serviceId} onChange={event => setServiceId(event.target.value)}>
              {services.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select></Field>
            <Field label="Título"><input required value={service.title} onChange={event => changeService("title", event.target.value)} /></Field>
            <Field label="Frase de presentación"><input required value={service.intro} onChange={event => changeService("intro", event.target.value)} /></Field>
            <Field label="Descripción"><textarea required rows={4} value={service.description} onChange={event => changeService("description", event.target.value)} /></Field>
            <Field label="Servicios incluidos (uno por línea)"><textarea rows={4} value={service.features.join("\n")} onChange={event => changeService("features", event.target.value.split("\n"))} /></Field>
          </> : <>
            <Field label="Equipo de demostración"><select value={productId} onChange={event => setProductId(event.target.value)}>
              {products.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select></Field>
            {product && <>
              <Field label="Nombre"><input required value={product.name} onChange={event => changeProduct("name", event.target.value)} /></Field>
              <Field label="Modelo"><input required value={product.model} onChange={event => changeProduct("model", event.target.value)} /></Field>
              <Field label="Precio de prueba en MXN"><input required type="number" min="0" value={product.price} onChange={event => changeProduct("price", Number(event.target.value))} /></Field>
              <Field label="Descripción"><textarea rows={4} value={product.description} onChange={event => changeProduct("description", event.target.value)} /></Field>
              <label><input type="checkbox" checked={product.published} onChange={event => changeProduct("published", event.target.checked)} /> Mostrar en su categoría cuando esté habilitada</label>
            </>}
          </>}
          <div className="editor-actions"><button className="editor-save" type="submit">Guardar borrador</button><button type="button" onClick={download}>Descargar JSON</button></div>
          <p role="status">{dirty ? "Cambios pendientes de guardar." : status}</p>
        </form>
        <section className="editor-preview" aria-label="Vista previa del sitio">
          <header><h2>Vista previa</h2><a href={`/?borrador#${preview}`} target="_blank" rel="noreferrer">Abrir en otra pestaña</a></header>
          <iframe key={revision} src={`/?borrador#${preview}`} title="Vista previa del borrador" />
        </section>
      </div>
    </main>
  </div>;
}

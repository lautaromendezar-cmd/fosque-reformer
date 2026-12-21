// Páginas legales: vacías a propósito hasta que el cliente entregue el texto.
import Link from "next/link";

export default function Legal({ titulo }: { titulo: string }) {
  return (
    <section className="legal bg-papel pb-[12vh]" aria-labelledby="t-legal">
      <div className="contenedor">
        <h1 id="t-legal" className="text-[length:var(--text-h2)]">
          {titulo}
        </h1>
        {/* TODO(cliente): contenido legal. Placeholder visible a propósito. */}
        <p className="suave mt-8 inline-block rounded-md border border-dashed px-4 py-3 regla">Texto pendiente. El cliente todavía no entregó este contenido.</p>
        <p className="mt-10">
          <Link href="/" className="boton boton-noche">
            Volver al inicio
          </Link>
        </p>
      </div>
    </section>
  );
}

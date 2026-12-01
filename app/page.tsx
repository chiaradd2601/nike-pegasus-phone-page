import Hero from "./components/Hero";
import SizePicker from "./components/SizePicker";
import { formatPrice, product, sizes } from "@/lib/product";

export default function Page() {
  const priceLabel = formatPrice(product.price);
  const available = sizes.filter((s) => s.status !== "sold_out").length;
  const fewLeft = sizes.filter((s) => s.status === "low_stock").length;
  const modelNumber = product.name.match(/\d+$/)?.[0] ?? "";

  return (
    <main className="mx-auto w-full max-w-[480px] pb-32">
      <Hero launchDate={product.launchDate} modelNumber={modelNumber} />

      <header className="px-4 pb-4 pt-4">
        <h1 className="text-2xl font-bold tracking-tight">{product.name}</h1>
        <p className="mt-0.5 text-sm text-muted">{product.colorway}</p>
        <p data-testid="price" className="mt-2.5 min-h-7 text-lg font-semibold">
          {priceLabel}
        </p>
        <p className="mt-2 text-[13px] text-muted">
          {available} taglie su {sizes.length} disponibili · {fewLeft} quasi esaurite
        </p>
      </header>

      <SizePicker sizes={sizes} priceLabel={priceLabel} />

      <section className="mt-6 border-t border-mist px-4 pt-5">
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-semibold">
            Dettagli tecnici
            <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Testo tecnico ufficiale da inserire: il file delle scorte non contiene le caratteristiche della scarpa.
          </p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-muted">Codice modello</dt>
            <dd>{product.styleCode}</dd>
            <dt className="text-muted">Colore</dt>
            <dd>{product.colorway}</dd>
          </dl>
        </details>
      </section>

      <section className="mt-6 border-t border-mist px-4 pt-5">
        <h2 className="text-[15px] font-semibold">Recensioni</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Ancora nessuna recensione: la {product.name} non è ancora uscita. Prendila tra i primi e racconta com&apos;è
          correrci.
        </p>
      </section>
    </main>
  );
}

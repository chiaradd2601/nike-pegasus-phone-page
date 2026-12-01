"use client";

import { useEffect, useState } from "react";
import type { Size } from "@/lib/product";

export default function SizePicker({ sizes, priceLabel }: { sizes: Size[]; priceLabel: string }) {
  const [picked, setPicked] = useState<Size | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2500);
    return () => clearTimeout(t);
  }, [added]);

  const pick = (size: Size) => {
    setPicked(size);
    setAdded(false);
  };

  return (
    <section aria-labelledby="sizes-title" className="px-4 pt-2">
      <div className="flex items-baseline justify-between">
        <h2 id="sizes-title" className="text-[15px] font-semibold">
          Scegli la taglia
        </h2>
        <span className="text-xs text-muted">Taglie EU</span>
      </div>

      {/* 26 buttons, 44 × 44, 7 per row. Sold-out sizes keep their place so the grid never shifts. */}
      <div data-testid="size-grid" role="radiogroup" aria-labelledby="sizes-title" className="mt-2.5 grid grid-cols-[repeat(7,44px)] justify-between gap-y-1.5">
        {sizes.map((size) => {
          const soldOut = size.status === "sold_out";
          const selected = picked?.sku === size.sku;
          return (
            <button
              key={size.sku}
              type="button"
              data-testid={soldOut ? "size-button-sold-out" : "size-button"}
              role="radio"
              aria-checked={selected}
              aria-label={soldOut ? `EU ${size.eu}, esaurita` : `EU ${size.eu}, US ${size.us}`}
              disabled={soldOut}
              onClick={() => pick(size)}
              className={[
                "h-11 w-11 rounded-[10px] border text-[13px] font-semibold transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                soldOut
                  ? "cursor-not-allowed border-mist bg-mist text-[#a3a4a8] bg-[linear-gradient(to_top_right,transparent_calc(50%-0.75px),#c4c5c9_50%,transparent_calc(50%+0.75px))]"
                  : selected
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink active:bg-mist",
              ].join(" ")}
            >
              {size.eu}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 min-h-5 text-[13px] text-muted">
        {picked ? (
          <>
            <b className="text-ink">EU {picked.eu}</b> · US {picked.us}
            {picked.status === "low_stock" && (
              <span className="ml-2 inline-flex items-center gap-1.5 font-semibold text-ink">
                <span className="h-2 w-2 rounded-full bg-volt ring-1 ring-volt-edge" />
                Ne restano poche
              </span>
            )}
          </>
        ) : (
          "Le taglie grigie sono esaurite."
        )}
      </p>

      {/* Buy bar, always within thumb reach */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-mist bg-white/90 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <button
          type="button"
          disabled={!picked}
          onClick={() => setAdded(true)}
          className={[
            "mx-auto flex h-14 w-full max-w-[480px] items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors",
            !picked
              ? "cursor-not-allowed bg-mist text-muted"
              : added
                ? "bg-volt text-ink"
                : "bg-ink text-white active:bg-black",
          ].join(" ")}
        >
          {!picked
            ? "Scegli una taglia"
            : added
              ? `Aggiunta al carrello · EU ${picked.eu}`
              : `Aggiungi al carrello · ${priceLabel}`}
        </button>
      </div>
    </section>
  );
}

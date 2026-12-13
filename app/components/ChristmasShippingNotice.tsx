"use client";

import { useSyncExternalStore } from "react";

// Avviso spedizioni di Natale: sparisce da solo dopo il 25 dicembre 2026 (ora italiana).
const HIDE_AFTER = new Date("2026-12-26T00:00:00+01:00");

export default function ChristmasShippingNotice({
  className = "",
}: {
  className?: string;
}) {
  // Lato server false, nel browser controlla la data: niente errori di idratazione.
  const visible = useSyncExternalStore(
    () => () => {},
    () => Date.now() < HIDE_AFTER.getTime(),
    () => false
  );

  if (!visible) return null;

  return (
    <p
      className={`rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/[0.06] px-5 py-4 text-base leading-7 text-white/80 ${className}`}
    >
      <span aria-hidden="true">🎄 </span>
      <strong className="font-semibold text-[#d4af37]">
        Vuoi riceverlo per Natale? Ordina entro giovedì 17 dicembre.
      </strong>{" "}
      Spedizione 7,00 €, di solito 2 giorni lavorativi in tutta Italia (isole
      escluse). Sotto Natale i corrieri possono ritardare: prima ordini, meglio
      è.
    </p>
  );
}

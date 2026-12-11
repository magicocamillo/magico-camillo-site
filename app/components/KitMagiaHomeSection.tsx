"use client";

import Link from "next/link";
import { addToCart } from "../data/carts";
import { products } from "../data/products";

// Sezione d'acquisto del Kit Magia in homepage, con proposta del libro
// "Il suono delle cose". Usa solo dati gia' presenti in app/data/products.ts.

const SHIPPING_COST = 7; // stesso valore fisso usato in app/cart/page.tsx

function formatPrice(value: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default function KitMagiaHomeSection() {
  const kit = products.find((p) => p.id === "kit-magia");
  const book = products.find((p) => p.id === "il-suono-delle-cose");

  if (!kit) return null;

  function handleAddToCart() {
    if (!kit) return;
    addToCart({
      id: kit.id,
      name: kit.name,
      price: kit.price,
      quantity: 1,
      image: kit.image,
    });
  }

  return (
    <section
      aria-labelledby="kit-magia-home-title"
      className="border-y border-white/10 bg-black py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-10 rounded-[32px] border border-[#d4af37]/20 bg-gradient-to-br from-[#151515] to-black p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:p-14">
          <Link
            href="/boutique/kit-magia"
            className="block overflow-hidden rounded-[24px] border border-white/10 bg-white/5 shadow-2xl"
          >
            <img
              src={kit.image}
              alt="Kit Magia di Magico Camillo: scatola con 11 veri giochi di magia per bambini"
              loading="lazy"
              className="aspect-square w-full object-cover transition duration-700 hover:scale-[1.03]"
            />
          </Link>

          <div>
            <p className="uppercase tracking-[0.35em] text-[#d4af37]">
              Dalla Boutique di Magico Camillo
            </p>

            <h2
              id="kit-magia-home-title"
              className="mt-5 text-4xl font-semibold leading-tight text-white lg:text-5xl"
            >
              Kit Magia — 11 veri giochi da imparare a casa
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/70">
              Undici veri oggetti per imparare giochi di magia e stupire
              parenti e amici, con video istruzioni incluse e una lettera
              dedicata ai genitori.
            </p>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-5xl font-black text-[#d4af37]">
                {formatPrice(kit.price)}
              </span>
              <span className="text-lg text-white/60">
                + spedizione {formatPrice(SHIPPING_COST)}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleAddToCart}
                className="min-h-[52px] rounded-full bg-[#d4af37] px-10 py-4 font-semibold uppercase tracking-[0.18em] text-black transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(212,175,55,.35)]"
              >
                Acquista il Kit
              </button>

              <Link
                href="/boutique/kit-magia"
                className="flex min-h-[52px] items-center justify-center rounded-full border border-[#d4af37] px-9 py-4 text-center uppercase tracking-[0.18em] text-[#d4af37] transition-all duration-300 hover:border-[#f4d66a] hover:bg-[#d4af37]/10"
              >
                Scopri gli 11 giochi
              </Link>
            </div>

            {book && (
              <Link
                href="/boutique/il-suono-delle-cose"
                className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#d4af37]/50"
              >
                <img
                  src={book.image}
                  alt="Copertina del libro Il suono delle cose"
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <span className="text-base leading-7 text-white/80">
                  Aggiungi <strong className="text-white">Il suono delle cose</strong>,
                  il libro con le bolle che non scoppiano, a{" "}
                  <strong className="text-[#d4af37]">
                    {formatPrice(book.price)}
                  </strong>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

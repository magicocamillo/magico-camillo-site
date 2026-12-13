"use client";

import Image from "next/image";
import Link from "next/link";
import { addToCart } from "../../data/carts";
import { products } from "../../data/products";
import Reveal from "./Reveal";
import ChristmasShippingNotice from "../ChristmasShippingNotice";

// Kit Magia in stile pagina prodotto: dati presi da app/data/products.ts.
const SHIPPING_COST = 7; // stesso valore fisso usato in app/cart/page.tsx

function formatPrice(value: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

const highlights = ["10 veri giochi", "Video istruzioni incluse", "Dai 5 anni"];

export default function KitMagiaShowcase() {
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
      className="bg-gradient-to-b from-black via-[#0d0d0d] to-black px-6 py-28 text-center sm:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.4em] text-[#d4af37]">
            Kit Magia
          </p>

          <h2
            id="kit-magia-home-title"
            className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            Porta la magia a casa.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
            Dieci veri giochi di magia per imparare, sorprendere
            parenti e amici e preparare il primo piccolo spettacolo.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 w-full max-w-[520px]" delay={0.1}>
          <Link
            href="/boutique/kit-magia"
            className="block overflow-hidden rounded-[32px] shadow-[0_40px_120px_rgba(212,175,55,0.12)]"
          >
            <Image
              src={kit.image}
              alt="La scatola del Kit Magia «Scuola di Magia» di Magico Camillo appoggiata su un tavolo di legno"
              width={3024}
              height={4032}
              sizes="(min-width: 640px) 520px, calc(100vw - 48px)"
              className="h-auto w-full"
            />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mx-auto mt-14 grid max-w-3xl gap-4 text-white/80 sm:grid-cols-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-white/10 px-5 py-4 text-lg"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-14 text-6xl font-semibold tracking-tight text-[#d4af37] sm:text-7xl">
            {formatPrice(kit.price)}
          </p>
          <p className="mt-3 text-lg text-white/60">
            + spedizione {formatPrice(SHIPPING_COST)}
          </p>

          <ChristmasShippingNotice className="mx-auto mt-6 max-w-xl" />

          <div className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleAddToCart}
              className="min-h-[56px] rounded-full bg-[#d4af37] px-10 font-semibold uppercase tracking-[0.16em] text-black transition-transform duration-300 hover:scale-[1.03]"
            >
              Acquista il Kit
            </button>

            <Link
              href="/boutique/kit-magia"
              className="flex min-h-[56px] items-center justify-center rounded-full border border-[#d4af37] px-9 uppercase tracking-[0.16em] text-[#d4af37] transition-colors duration-300 hover:bg-[#d4af37]/10"
            >
              Scopri i 10 giochi
            </Link>
          </div>
        </Reveal>

        {book && (
          <Reveal className="mt-20" delay={0.1}>
            <Link
              href="/boutique/il-suono-delle-cose"
              className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 text-center transition-colors duration-300 hover:border-[#d4af37]/50 sm:flex-row sm:text-left"
            >
              <Image
                src={book.image}
                alt="Il libro Il suono delle cose di Magico Camillo"
                width={3508}
                height={1890}
                sizes="(min-width: 640px) 176px, calc(100vw - 88px)"
                className="h-auto w-full rounded-2xl sm:w-44"
              />
              <span className="flex-1">
                <span className="block text-sm uppercase tracking-[0.25em] text-white/50">
                  Da aggiungere al Kit
                </span>
                <span className="mt-2 block text-xl font-semibold text-white">
                  Il suono delle cose
                </span>
                <span className="block italic text-[#d4af37]">
                  Il libro con le bolle che non scoppiano
                </span>
              </span>
              <span className="text-2xl font-semibold text-white">
                {book ? formatPrice(book.price) : null}
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

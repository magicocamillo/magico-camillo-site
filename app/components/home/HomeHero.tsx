"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useParallax } from "./useParallax";

// Sezione con parallasse n. 1 di 2 in homepage.

// Foto diversa per telefono (verticale) e computer (orizzontale): il browser
// scarica solo quella adatta allo schermo.
const common = {
  alt: "Magico Camillo, mago comico, in scena con occhiali e papillon rosso",
  sizes: "100vw",
  fill: true,
  priority: true,
};

const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({ ...common, src: "/images/about/hero.jpg" });

const {
  props: { srcSet: mobileSrcSet, ...mobileImg },
} = getImageProps({ ...common, src: "/images/camillo/hero.jpg" });

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useParallax(sectionRef, [
    { ref: photoRef, speed: 0.22 },
    { ref: textRef, speed: -0.06, fadeOut: true },
  ]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-black"
    >
      {/* FOTO */}
      <div ref={photoRef} className="absolute inset-x-0 top-0 bottom-0 md:-bottom-[20%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
          <source srcSet={mobileSrcSet} />
          <img
            {...mobileImg}
            alt={common.alt}
            className="select-none object-cover object-[50%_20%] md:object-[0%_30%]"
          />
        </picture>
      </div>

      {/* VELO PER LA LEGGIBILITÀ */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/15 to-transparent md:block" />

      {/* TESTO */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto w-full max-w-screen-2xl px-6 pb-14 pt-40 sm:px-10 lg:px-16 lg:pb-28"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-[#d4af37] sm:text-sm sm:tracking-[0.4em]">
          Magia comica • Teatro • Meraviglia
        </p>

        <h1 className="mt-6 max-w-4xl text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-7xl xl:text-8xl">
          <span className="sr-only">Magico Camillo: </span>
          La magia che fa ridere.
          <br />
          <span className="bg-gradient-to-r from-[#d4af37] to-[#fff3c0] bg-clip-text text-transparent">
            E resta nel cuore.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl sm:leading-9">
          Spettacoli di magia comica per bambini e famiglie, nei Family Hotel,
          nei teatri e negli eventi.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/richiedi-preventivo"
            className="flex min-h-[56px] items-center justify-center rounded-full bg-[#d4af37] px-8 text-sm font-semibold uppercase tracking-[0.12em] text-black sm:text-base sm:tracking-[0.16em] transition-transform duration-300 hover:scale-[1.03]"
          >
            Richiedi un preventivo
          </Link>

          <Link
            href="/spettacoli"
            className="flex min-h-[56px] items-center justify-center rounded-full border border-white/40 px-8 text-sm uppercase tracking-[0.12em] text-white sm:text-base sm:tracking-[0.16em] transition-colors duration-300 hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            Scopri gli spettacoli
          </Link>
        </div>
      </div>
    </section>
  );
}

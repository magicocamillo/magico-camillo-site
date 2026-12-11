"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Reveal from "./Reveal";
import { useParallax } from "./useParallax";

// Sezione con parallasse n. 2 di 2 in homepage.

const points = [
  {
    title: "Magia",
    text: "Effetti sorprendenti, comicità e partecipazione continua che coinvolgono grandi e bambini.",
  },
  {
    title: "Risate",
    text: "Uno spettacolo dove tutta la famiglia ride insieme, senza mai smettere di stupirsi.",
  },
  {
    title: "Emozioni",
    text: "Il finale lascia sempre un ricordo speciale, capace di restare nel cuore del pubblico.",
  },
];

export default function ExperienceParallax() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useParallax(sectionRef, [{ ref: photoRef, speed: 0.12 }]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-black px-6 py-32 sm:px-10 lg:px-16 lg:py-48"
    >
      {/* FOTO (più alta della sezione per non scoprire i bordi) */}
      <div ref={photoRef} className="absolute inset-x-0 -bottom-[18%] -top-[18%]">
        <Image
          src="/images/spettacoli/spettacoli-hero.jpg"
          alt="Magico Camillo sul palco davanti al pubblico durante uno spettacolo"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative z-10 mx-auto max-w-screen-xl">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.3em] text-[#d4af37]">
            L&apos;esperienza
          </p>

          <h2 className="mt-6 max-w-5xl text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Non porto soltanto magia.
            <br />
            Porto ricordi.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.12}>
              <div className="h-full rounded-[28px] border border-white/15 bg-black/55 p-8 lg:p-10">
                <div className="mb-6 h-[2px] w-14 bg-[#d4af37]" />
                <h3 className="text-3xl font-semibold text-white">
                  {point.title}
                </h3>
                <p className="mt-4 text-lg leading-8 text-white/75">
                  {point.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <Link
            href="/spettacoli"
            className="inline-flex min-h-[56px] items-center justify-center rounded-full bg-[#d4af37] px-9 font-semibold uppercase tracking-[0.16em] text-black transition-transform duration-300 hover:scale-[1.03]"
          >
            Scopri gli spettacoli
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

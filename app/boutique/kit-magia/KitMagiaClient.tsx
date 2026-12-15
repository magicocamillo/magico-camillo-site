"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "../../data/carts";
import { Product, products } from "../../data/products";
import ChristmasShippingNotice from "../../components/ChristmasShippingNotice";

const kitMagia = products.find(
  (item) => item.id === "kit-magia"
);

const suonoDelleCose = products.find(
  (item) => item.id === "il-suono-delle-cose"
);

export default function KitMagiaClient() {
  if (!kitMagia) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Prodotto non trovato
          </h1>

          <p className="mt-5 text-white/60">
            Il Kit Magia non è presente nell’elenco dei prodotti.
          </p>
        </div>
      </main>
    );
  }

  return <KitMagiaContent product={kitMagia} />;
}

function KitMagiaContent({
  product,
}: {
  product: Product;
}) {
  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || product.image
  );

  function handleAddToCart() {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });

    window.dispatchEvent(new Event("cartUpdated"));
  }

  function formatPrice(value: number) {
    return new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  }

  return (
    <main className="min-h-screen bg-black px-6 pb-32 pt-40 text-white">
      <section className="mx-auto max-w-7xl">
        <div className="grid items-start gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div>
            <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 shadow-2xl">
              <img
                src={selectedImage}
                alt={product.name}
                className="aspect-square w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>

            {product.images.length > 0 && (
              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {product.images.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Mostra immagine di ${product.name}`}
                    className={`overflow-hidden rounded-2xl border transition duration-300 ${
                      selectedImage === image
                        ? "scale-105 border-[#d4af37]"
                        : "border-white/10 hover:border-[#d4af37]/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Anteprima di ${product.name}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="uppercase tracking-[0.45em] text-[#d4af37]">
              Magia per bambini
            </p>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Kit Magia
            </h1>

            <p className="mt-7 text-2xl font-semibold text-white/80">
              Diventa anche tu un vero mago
            </p>

            <p className="mt-10 text-7xl font-black text-[#d4af37]">
              {formatPrice(product.price)}
            </p>

            <ChristmasShippingNotice className="mt-6" />

            <p className="mt-10 text-xl leading-9 text-white/70">
              Dieci veri giochi di magia per imparare,
              sorprendere parenti e amici e preparare il tuo primo piccolo
              spettacolo.
            </p>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-12 w-full rounded-full bg-[#d4af37] px-10 py-6 text-2xl font-bold text-black transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(212,175,55,0.45)]"
            >
              Acquista ora
            </button>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-center font-semibold text-white/80"
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#d4af37]"
                  />

                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-32 rounded-[40px] border border-[#d4af37]/20 bg-gradient-to-br from-[#151515] to-black p-8 lg:p-16">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="uppercase tracking-[0.45em] text-[#d4af37]">
                Dentro la scatola
              </p>

              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Non è una scatola di trucchi.
                <br />
                <span className="text-[#d4af37]">
                  È la mia scuola di magia, da portare a casa.
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
              <p>
                Il Kit Magia nasce con un&apos;idea precisa: pochi giochi, ma
                veri. Dentro ci sono 10 veri giochi, scelti e dimostrati da un
                mago vero, con materiali di qualità fatti per essere usati,
                provati e riprovati a lungo. E sono giochi scelti con cura,
                diversi da quelli che si trovano di solito nelle scatole in
                commercio: quelli che un mago porta davvero in scena.
              </p>

              <p>
                Ogni gioco è spiegato nelle video istruzioni: il bambino
                guarda, impara passo passo, si allena con i suoi tempi e poi fa
                il suo piccolo spettacolo davanti a parenti e amici. Alcuni
                giochi riescono subito e danno la gioia della prima meraviglia.
                Altri chiedono un po&apos; di studio e allenamento, come il
                celebre gioco dei tre bussolotti: è così che si diventa maghi
                veri.
              </p>

              <p>
                Nella scatola trovi anche una lettera per i genitori, sul
                valore educativo di prepararsi, mettersi alla prova e mostrarsi
                davanti a un pubblico.
              </p>

              <p className="font-semibold text-white">
                Kit Magia: 30 € + 7 € di spedizione. Dai 5 ai 200 anni.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-24 rounded-[40px] border border-[#d4af37]/20 bg-gradient-to-br from-[#111] to-black p-8 lg:p-16">
          <div className="text-center">
            <p className="uppercase tracking-[0.45em] text-[#d4af37]">
              Video istruzioni
            </p>

            <h2 className="mt-6 text-4xl font-bold lg:text-6xl">
              Guarda un&apos;anteprima
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-xl leading-9 text-white/70">
              Un piccolo estratto delle video istruzioni incluse nel kit.
              Spiegazioni semplici, chiare e pensate per accompagnare il
              bambino passo dopo passo.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-black shadow-2xl">
            <video
              controls
              preload="metadata"
              playsInline
              className="aspect-video w-full"
            >
              <source
                src="/video/kit-magia-anteprima.mp4"
                type="video/mp4"
              />

              Il browser non supporta la riproduzione del video.
            </video>
          </div>

          <p className="mt-8 text-center italic text-white/50">
            Le istruzioni complete sono riservate a chi acquista il Kit Magia.
          </p>
        </section>

        <section className="mt-24 rounded-[40px] border border-white/10 bg-white/5 p-8 text-center lg:p-16">
          <p className="uppercase tracking-[0.45em] text-[#d4af37]">
            Molto più di un gioco
          </p>

          <h2 className="mt-6 text-4xl font-bold lg:text-6xl">
            La magia aiuta a crescere
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-9 text-white/70">
            Nel kit è presente anche una lettera dedicata ai genitori, con
            pensieri poetici e riflessioni sul valore educativo
            dell&apos;esibirsi. Preparare un gioco di magia significa
            scoprire, organizzarsi, mettersi alla prova, mostrarsi davanti a
            un pubblico, superare l&apos;ansia e sviluppare fiducia nelle
            proprie capacità.
          </p>

          <p className="mt-10 text-3xl font-bold text-[#d4af37]">
            Consigliato dai 5 ai 200 anni.
          </p>
        </section>
        {suonoDelleCose && (
          <section className="mt-24 rounded-[40px] border border-white/10 bg-white/5 p-6 sm:p-8 lg:p-12">
            <p className="text-center uppercase tracking-[0.45em] text-[#d4af37] sm:text-left">
              Ti potrebbe piacere anche
            </p>

            <Link
              href="/boutique/il-suono-delle-cose"
              className="mt-8 flex flex-col items-center gap-6 text-center transition sm:flex-row sm:text-left"
            >
              <img
                src={suonoDelleCose.image}
                alt="Copertina del libro Il suono delle cose"
                loading="lazy"
                className="h-40 w-40 shrink-0 rounded-3xl border border-white/10 object-cover"
              />

              <div className="flex-1">
                <h2 className="text-3xl font-bold lg:text-4xl">
                  Il suono delle cose
                </h2>

                <p className="mt-2 text-xl italic text-[#d4af37]">
                  Il libro con le bolle che non scoppiano
                </p>

                <p className="mt-4 text-3xl font-black text-white">
                  {formatPrice(suonoDelleCose.price)}
                </p>
              </div>

              <span className="flex min-h-[52px] items-center justify-center rounded-full border border-[#d4af37] px-8 py-4 uppercase tracking-[0.18em] text-[#d4af37] transition hover:bg-[#d4af37]/10">
                Scopri il libro
              </span>
            </Link>
          </section>
        )}
      </section>
    </main>
  );
}

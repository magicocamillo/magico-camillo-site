import Reveal from "./Reveal";

const stats = [
  { value: "15+", label: "Anni di esperienza" },
  { value: "3000+", label: "Spettacoli" },
  { value: "100+", label: "Hotel e strutture servite" },
];

export default function HomeStats() {
  return (
    <section className="bg-black px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 text-center sm:grid-cols-3 sm:gap-6">
        {stats.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.12}>
            <p className="text-6xl font-semibold tracking-tight text-[#d4af37] lg:text-8xl">
              {item.value}
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.22em] sm:text-base text-white/60">
              {item.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

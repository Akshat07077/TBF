import { brandValues } from "@/data/site";

export function WhyBand() {
  return (
    <section className="shell py-16 md:py-24">
      <p className="kicker">Why Three Brothers Farms</p>
      <h2 className="display mt-3 max-w-xl text-[clamp(2rem,4vw,3.4rem)]">Ingredients, handled with care.</h2>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {brandValues.map((value, index) => (
          <li key={value.title} className="bg-white px-5 py-6 lift">
            <p className="font-display text-3xl italic text-gold">0{index + 1}</p>
            <h3 className="mt-3 font-display text-2xl tracking-[-0.03em]">{value.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

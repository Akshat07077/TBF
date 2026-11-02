import Image from "next/image";

export function ProductStoryGallery({
  frames,
}: {
  frames: Array<{ src: string; caption: string }>;
}) {
  if (!frames.length) return null;

  return (
    <section className="mt-12 scroll-mt-28">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold">In pictures</p>
          <h3 className="display mt-2 text-[clamp(1.6rem,3vw,2.4rem)]">From jar to kitchen.</h3>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {frames.map((frame) => (
          <figure
            key={frame.src + frame.caption}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-2"
          >
            <Image
              src={frame.src}
              alt={frame.caption}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-3 pb-3 pt-10 text-[11px] uppercase tracking-[0.12em] text-cream">
              {frame.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

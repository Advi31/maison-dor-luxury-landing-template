import { Reveal } from "./Reveal";
import { GoldDivider } from "./GoldDivider";
import living from "@/assets/lifestyle-living.jpg";
import bedroom from "@/assets/lifestyle-bedroom.jpg";
import dining from "@/assets/lifestyle-dining.jpg";
import staircaseVideo from "@/assets/lifestyle-staircase.mp4.asset.json";

const moments = [
  {
    img: living,
    video: staircaseVideo.url,
    eyebrow: "Mornings, redefined",
    title: "Designed for comfort & elegance",
    body: "Sunlight pours through floor-to-ceiling glass. The day begins slowly, in spaces made for the people you love.",
  },
  {
    img: dining,
    video: null as string | null,
    eyebrow: "Evenings under lanterns",
    title: "Where memories are made",
    body: "Long dinners on the terrace. Vines overhead, mountains beyond, and the quiet luxury of time well spent.",
  },
  {
    img: bedroom,
    video: null as string | null,
    eyebrow: "Sanctuary",
    title: "A retreat that feels like home",
    body: "Linen, marble, and morning light. Every suite is a private world — calm, considered, and entirely yours.",
  },
];

export function Lifestyle() {
  return (
    <section id="lifestyle" className="relative bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
            <span className="gold-divider mr-3 sm:mr-4 align-middle" />
            Experience the Lifestyle
            <span className="gold-divider ml-3 sm:ml-4 align-middle" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
            Where luxury meets <em className="italic text-gold">comfort</em>.
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-muted-foreground leading-[1.7] sm:leading-[1.8]">
            More than addresses — these are the quiet, beautiful moments of a life
            well lived. Cinematic light, considered detail, and a feeling that
            stays with you long after the door closes.
          </p>
        </Reveal>

        <div className="mt-16 sm:mt-24 space-y-20 sm:space-y-32 lg:space-y-40">
          {moments.map((m, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={m.title}
                className={`grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal className="lg:col-span-7">
                  <div className="group relative overflow-hidden rounded-sm shadow-luxe">
                    {!m.video && (
                      <img
                        src={m.img}
                        alt={m.title}
                        loading="lazy"
                        width={1600}
                        height={1200}
                        className="touch-cinematic-img h-[280px] sm:h-[380px] w-full object-cover transition-transform duration-[2200ms] ease-out group-hover:scale-105 lg:h-[560px]"
                      />
                    )}
                    {m.video && (
                      <video
                        src={m.video}
                        poster={m.img}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                        aria-hidden
                        className="h-[280px] sm:h-[380px] w-full object-cover transition-transform duration-[2200ms] ease-out group-hover:scale-105 lg:h-[560px]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-foreground/30 via-transparent to-transparent" />
                    <span className="absolute top-0 left-0 h-8 w-8 sm:h-10 sm:w-10 border-l-2 border-t-2 border-gold-soft/80" />
                    <span className="absolute bottom-0 right-0 h-8 w-8 sm:h-10 sm:w-10 border-r-2 border-b-2 border-gold-soft/80" />
                  </div>
                </Reveal>

                <Reveal delay={200} className="lg:col-span-5">
                  <p className="eyebrow mb-4 sm:mb-5 text-[0.6rem] sm:text-[0.7rem]">
                    <span className="gold-divider mr-3 sm:mr-4 align-middle" />
                    {m.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl leading-[1.1] sm:text-3xl md:text-4xl lg:text-5xl">
                    {m.title}
                  </h3>
                  <div className="mt-4 sm:mt-6 h-px w-12 sm:w-16 bg-gold/70" />
                  <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-[1.7] sm:leading-[1.8] text-muted-foreground">
                    {m.body}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>

        <Reveal className="mt-20 sm:mt-28">
          <GoldDivider />
        </Reveal>
      </div>
    </section>
  );
}
